# Productivity Suite - Chrome Extension

A robust, production-ready Chrome Extension built with Manifest V3, React, and Webpack.

## Features

- **Tab Management**: Save your current window's tabs as a session and restore them later.
- **Website Blocker**: Add sites to your blocklist. The extension will automatically prevent navigation to these sites, synced across your devices.
- **Note-Taking**: A convenient markdown-enabled notepad in your popup.
- **Custom New Tab**: Overrides the default Chrome new tab with a sleek, minimalist dashboard showing the current time, your notes, and saved sessions.
- **Context Menu Integration**: Right-click on any page to quickly append the URL and title to your notes.
- **Data Export**: Export all your stored sessions, notes, and blocklist data to a JSON file.

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the extension:
   ```bash
   npm run build
   ```
   This will generate a `dist` directory with the compiled files.

### Loading in Chrome

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** (toggle in the top right corner).
3. Click **Load unpacked** and select the **root directory** of this project (the folder containing `manifest.json`).
4. The extension is now installed! You can pin it to your toolbar for easy access.

## Tech Stack

- **React**: For building the Popup, Options, and New Tab user interfaces.
- **Webpack**: For bundling the React components, CSS, and service workers.
- **Vanilla CSS**: Used for crafting a premium, dynamic, and responsive UI.
- **Manifest V3**: Utilizing the latest Chrome extension APIs for security, performance, and background processing.

## Project Structure

- `/ (root)` - Contains `manifest.json`, HTML entry points, and `background.js`.
- `/src/` - React source code for the UI components.
- `/dist/` - Bundled and minified code ready to be loaded by Chrome.
