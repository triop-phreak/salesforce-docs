---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f386245295e7d8afc9b61d6007b2a9bea4305fb4bf0806d26168180b2657cfe4
title: Troubleshoot Installation Problems
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-validate-lwc-offline-installation-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline-installation-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6af26c6ce7106cd29149ff5b037a8878f1806e8896c52c6ca159ef53f4f28e9d
products:
  - Mobile App
---

# Troubleshoot Installation Problems

The Komaci Static Analyzer is implemented as a plugin for ESLint, a well-known JavaScript validation tool. ESLint plugins can be finicky in their installation and configuration, requiring that all pieces are perfectly aligned for success.

Unfortunately, there’s often not much feedback—if any—if something went wrong in the process. The most likely clue that there’s a problem is when known errors in your code produce no feedback.

If you’re not sure if the static analyzer or ESLint has been successfully configured, open an LWC JavaScript file where you would expect linting feedback. Then, check the ESLint section of the Output panel in VS Code for feedback messages. To open the Output panel, click View → Output. Then, to open the ESLint logs, select ESLint from the dropdown in the upper right corner of the Output panel.

![ESLint console output in VS Code, showing an installation error.](https://developer.salesforce.com/media/mobile-offline/dx_validate_vscode_eslint_console.png)

**Common Issues**

- **Install into your project** — For the validation package to function properly, you must install all dependent packages using the commands in the installation instructions from the root directory of your project. For example, the error in the preceding Output panel screenshot indicates a missing package. This is due to not installing a package required for the project.
- **Check your .eslintrc.json file** — If you misconfigure your .eslintrc.json, the ESLint Output panel might show an error related to that file. Ensure that the lines you add to your .eslintrc.json look exactly like the example in the installation instructions and fix any syntax errors.
- **ESLint must be authorized** — If you don’t see any feedback in the ESLint output view, the ESLint server itself is likely not getting initialized for your project. Make sure that you have:

  - Installed the[ESLint extension](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) for Visual Studio Code.
  - Installed project dependencies into your project with `npm install` (or `yarn install`) from your project’s root directory. The command installs the ESLint package and other dependencies locally to your project.
  - Authorized ESLint to run in your project. If it’s not, you might see an “error” squiggly line in the first line of your JavaScript file, indicating that ESLint isn’t authorized. Hovering over that error gives you the option to authorize it for your project.
