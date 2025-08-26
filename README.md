# Cursor Billing Cycle Progress

A simple VS Code extension that shows your progress through the Cursor billing cycle.

## Features

- 📅 **Billing Cycle Progress**: Shows percentage of current billing cycle completed
- ⚙️ **Single Setting**: Configure your usage reset day (1-31)
- 🔄 **Real-time Updates**: Updates every minute automatically
- 📍 **Status Bar Integration**: Always visible in VS Code status bar
- 💡 **Detailed View**: Click for cycle information

## Installation & Testing

### For Personal Use (No Marketplace Required)

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Build the Extension**:
   ```bash
   npm run compile
   ```

3. **Test in Development Mode**:
   - Open this folder in VS Code
   - Press `F5` to launch extension development host
   - The extension will be active in the new window

4. **Package for Installation** (Optional):
   ```bash
   npx vsce package
   ```
   Then install the `.vsix` file via VS Code: `Ctrl+Shift+P` → "Extensions: Install from VSIX..."

## Usage

1. **View Progress**: Look for the calendar icon in the status bar showing your cycle progress (e.g., `📅 67%`)
2. **Detailed View**: Click the status bar item to see cycle details
3. **Configure Reset Day**: Click "Configure Reset Day" in the details dialog or go to Settings:
   - Open Settings (`Ctrl+,`)
   - Search for "cursor billing cycle"
   - Set "Usage Reset Day" to your reset date (default: 11)

## Settings

- `cursorBillingCycle.usageResetDay`: Day of month when Cursor usage resets (1-31, default: 11)

## How It Works

The extension calculates your progress through the current billing cycle:

- **Current Cycle**: From your last reset date to the next reset date
- **Progress**: Days elapsed ÷ Total days in cycle × 100
- **Example**: Reset on 11th, today is 26th = 50% through 30-day cycle

## Example

If your usage resets on the **11th**:
- November 11 → December 11 = 30 days total
- If today is November 26 = 15 days in = **50%**

## Privacy

This extension only:
- Calculates dates locally (no network requests)
- Stores your reset day in VS Code settings
- Does not collect or transmit any personal data
