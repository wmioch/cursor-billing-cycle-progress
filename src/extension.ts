import * as vscode from 'vscode';

let statusBarItem: vscode.StatusBarItem;
let updateInterval: NodeJS.Timeout | undefined;

export function activate(context: vscode.ExtensionContext) {
    console.log('Cursor Billing Cycle extension is now active!');

    // Create status bar item
    statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.command = 'cursorBillingCycle.showDetails';
    context.subscriptions.push(statusBarItem);

    // Register command to show details
    let disposable = vscode.commands.registerCommand('cursorBillingCycle.showDetails', () => {
        showCycleDetails();
    });

    context.subscriptions.push(disposable);

    // Listen for configuration changes
    context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(e => {
        if (e.affectsConfiguration('cursorBillingCycle')) {
            updateStatusBar();
        }
    }));

    // Update status bar initially
    updateStatusBar();

    // Update every minute
    updateInterval = setInterval(updateStatusBar, 60000);
}

export function deactivate() {
    if (updateInterval) {
        clearInterval(updateInterval);
    }
    if (statusBarItem) {
        statusBarItem.dispose();
    }
}

function updateStatusBar() {
    const config = vscode.workspace.getConfiguration('cursorBillingCycle');
    const resetDay = config.get('usageResetDay', 11);

    const cycleData = getBillingCycleProgress(resetDay);

    const progressPercent = Math.round(cycleData.progressPercentage);
    statusBarItem.text = `$(calendar) ${progressPercent}%`;

    const tooltip = `Cursor Billing Cycle Progress\n` +
        `Progress: ${cycleData.progressPercentage.toFixed(1)}%\n` +
        `Cycle: ${cycleData.currentResetDate.toLocaleDateString('en-GB')} → ${cycleData.nextResetDate.toLocaleDateString('en-GB')}\n` +
        `Days: ${cycleData.daysElapsed} of ${cycleData.totalDays} (${cycleData.daysRemaining} remaining)`;

    statusBarItem.tooltip = tooltip;
    statusBarItem.show();
}

function showCycleDetails() {
    const config = vscode.workspace.getConfiguration('cursorBillingCycle');
    const resetDay = config.get('usageResetDay', 11);
    const cycleData = getBillingCycleProgress(resetDay);

    const message = `📅 Cursor Billing Cycle Progress\n\n` +
        `Progress: ${cycleData.progressPercentage.toFixed(1)}%\n` +
        `Reset Day: ${resetDay}th of each month\n` +
        `Current Cycle: ${cycleData.currentResetDate.toLocaleDateString('en-GB')} → ${cycleData.nextResetDate.toLocaleDateString('en-GB')}\n` +
        `Days Elapsed: ${cycleData.daysElapsed} of ${cycleData.totalDays}\n` +
        `Days Remaining: ${cycleData.daysRemaining}`;

    vscode.window.showInformationMessage(message, 'Configure Reset Day').then(selection => {
        if (selection === 'Configure Reset Day') {
            vscode.commands.executeCommand('workbench.action.openSettings', 'cursorBillingCycle.usageResetDay');
        }
    });
}

function getBillingCycleProgress(resetDay: number) {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    // Calculate current reset date
    let currentResetDate = new Date(currentYear, currentMonth, resetDay);

    // If current date is before reset day, use previous month's reset date as start
    if (currentDate.getDate() < resetDay) {
        currentResetDate = new Date(currentYear, currentMonth - 1, resetDay);
    }

    // Calculate next reset date
    const nextResetDate = new Date(currentResetDate);
    nextResetDate.setMonth(nextResetDate.getMonth() + 1);

    // Calculate days between reset dates
    const totalDays = Math.round((nextResetDate.getTime() - currentResetDate.getTime()) / (1000 * 60 * 60 * 24));

    // Calculate days elapsed since current reset
    const daysElapsed = Math.round((currentDate.getTime() - currentResetDate.getTime()) / (1000 * 60 * 60 * 24));

    // Calculate progress percentage
    const progressPercentage = (daysElapsed / totalDays) * 100;
    const daysRemaining = totalDays - daysElapsed;

    return {
        resetDay,
        currentResetDate,
        nextResetDate,
        totalDays,
        daysElapsed,
        daysRemaining,
        progressPercentage
    };
}
