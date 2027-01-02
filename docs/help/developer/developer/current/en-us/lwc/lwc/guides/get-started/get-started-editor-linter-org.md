---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ab75cb5510ec9dfeef3e00736ff796a6c7e605f2e7e22a0ab4ab9556fe1a417
title: Set Up an Editor, Linter, and Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-editor-linter-org.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-editor-linter-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f7e6896b044d7baa7337d67d734bd52e589d7e4ee020fb4cd7d08bfaf58bce
products:
  - Salesforce Platform
---
# Set Up an Editor, Linter, and Org

Whatever your development workflow, you have to set up your code editor, set up linting, and configure an org to see your component in action.

## Install a Code Editor

To develop Lightning web components, use your favorite code editor.

We recommend using Visual Studio Code because its Salesforce Extension Pack provides powerful features for working with the Salesforce CLI, the Lightning Component framework, Apex, and Visualforce.

If you choose to work with Visual Studio Code, install it with the Salesforce Extension Pack.

- [Visual Studio Code](https://code.visualstudio.com/) (VS Code)
- [Salesforce Extension Pack](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode) for Visual Studio Code

The Salesforce Extension Pack installs helpful extensions for LWC development, including those for Apex code completion and SLDS validation. We also recommend using Prettier for code formatting. VS Code can install Prettier as an extension. For other editors, see the [Prettier documentation](https://prettier.io/).

**note:** You can’t develop Lightning web components in the Salesforce Developer Console.

## Set Up Linting

Linting finds errors in your code while you’re editing, before you compile. Linting is more than spell-checking, it steers you away from anti-patterns and towards good patterns. Salesforce has created ESLint rules to minimize Lightning Web Components programming mistakes.

**important:** We recommend migrating your projects to ESLint v9 as soon as possible. Starting in Spring '26, all new ESLint rules and bug fixes will only support ESLint v9.

To make your projects compatible with ESLint v9, follow the instructions in [Salesforce Developers: Lightning Web Components Now Supports ESLint v9](https://developer.salesforce.com/blogs/2025/05/lightning-web-components-now-supports-eslint-v9). For information about breaking changes for ESLint v9, see [ESLint: Migrate to v9.x](https://eslint.org/docs/latest/use/migrate-to-9.0.0).

If you’re using a Salesforce DX project, you don’t have to set up linting manually. See [Develop in Scratch Orgs](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-sfdx-scratch-org.md) and [Develop in Non-Scratch Orgs](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-sfdx-deploy.md).

If you aren’t using a Salesforce DX project, install the ESLint rules from the command line. See the [github/salesforce/eslint-plugin-lwc](https://github.com/salesforce/eslint-plugin-lwc) and [github/salesforce/eslint-config-lwc](https://github.com/salesforce/eslint-config-lwc) repositories for instructions.

**tip:** There are three configuration levels for linting rules. Check out the [eslint-config-lwc](https://github.com/salesforce/eslint-config-lwc) README and choose the configuration that matches your coding needs.

If you are developing components to run in Lightning Web Security, see [Install ESLint Rules for Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-tools-lint.html).

## Set Up a Development Org

Sign up for a Developer Edition org.

- [Developer Edition Sign-Up Form](https://developer.salesforce.com/signup)

You can develop Lightning web components in scratch orgs and non-scratch orgs. To create scratch orgs, configure an org as a Dev Hub. Local development requires a scratch org.

The Salesforce CLI works a bit differently with scratch orgs than it does with non-scratch orgs. We create a project and go over the workflows in [Develop with Salesforce DX Tools](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-sfdx.md).

**note:** Beginning in Winter ’23, Lightning Web Security (LWS) is enabled by default in scratch orgs. For more information, see [Enable and Disable LWS in Scratch Orgs](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable-scratch-orgs.html).

## Enable Debug Mode in Your Development Org

To make it easier to debug JavaScript code, enable debug mode in your org. When you enable debug mode, framework JavaScript code isn’t minified, so it’s easier to read and debug. Debug mode also adds more detailed output for some warnings and errors.

Only enable debug mode for users who are actively developing or debugging JavaScript. Salesforce is slower for users who have it enabled.

1.  In Salesforce, from Setup, enter `Debug Mode` in the Quick Find box, then select **Debug Mode**.
2.  In the user list, locate any users who need debug mode enabled. If necessary, use the standard list view controls to filter your org’s users.
3.  Enable the selection checkbox next to users for whom you want to enable debug mode.
4.  Click **Enable**.

**See Also**

- [HTML Template Errors](https://developer.salesforce.com/docs/platform/lwc/reference/reference-template-errors.md)
- [Debug Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/debug/debug-intro.md)
