---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06c2155639822f406557d8fb935e84830aa8f2d38cfdc6d3e672092793070867
title: Debug Your Storefront Next App Locally
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-debug-locally.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-debug-locally.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e503239130a1b568f5fe0752cfaf5a2f2c7f85350aaa984c7ba13f7648b4069b
products:
  - B2C Commerce
---
# Debug Your Storefront Next App Locally

By default, the app server displays console messages in the terminal but you can't observe code execution. This limitation can make it hard to debug the code that renders pages on the server side (or on your local machine). For enhanced debugging, start your local development server with an alternate command that runs an inspector process in Node.js that a debugger attaches to.

For more information about the inspector process in Node.js, see the [Node.js documentation](https://nodejs.org/api/inspector.html).

Attach the debugger included in many popular browsers and text editors to Node’s inspector process. Here are instructions for Google Chrome and Visual Studio Code.

### Google Chrome

1. Open a terminal.
2. Go to your project directory.
3. Start your local dev server using `pnpm dev:debug`.
4. To confirm that the debugger is listening, look for a “Debugger listening” message in the terminal output.
5. Open Chrome and enter the URL `chrome://inspect`.
6. Click **Open dedicated DevTools for Node**.
7. DevTools opens in a new window.
8. To confirm that the debugger is attached, look for a “Debugger attached” message in the terminal output.
9. Set breakpoints, add `debugger` statements, and so on.
10. Load a page from your local development server in Chrome.
11. Use the dedicated window for debugging.

Now you can trace the execution of your server-side code!

To learn more about debugging with breakpoints in DevTools, see [Chrome DevTools](https://developer.chrome.com/docs/devtools/) from Google.

### Visual Studio Code

1. Open your project files in Visual Studio Code.
2. From the menu bar, click **Terminal** > **New Terminal**.
3. Start your local dev server using `pnpm dev:debug`.
4. Open the Command Palette. Shortcut for Windows: `Ctrl` + `Shift` + `P`. Shortcut for Mac `Command` + `Shift` + `P`.
5. Type the following command: “Debug: Attach to Node Process.”
6. A list of the Node processes appears. Choose the first one in the list.
7. To confirm that the debugger is attached, look for a “Debugger Attached” message in the terminal output.
8. Set breakpoints, add debugger statements, and so on.
9. Load a page from your local development server in your web browser.
10. Use the integrated debugger in Visual Studio Code for debugging.

Now you can trace the execution of your server-side code in Visual Studio Code!

**tip:** To avoid having to attach the Node process repeatedly, open the Command Palette and enter “Debug: Toggle Auto Attach.” Toggle the setting to **Always** and restart your local dev server in the Visual Studio Code terminal.
