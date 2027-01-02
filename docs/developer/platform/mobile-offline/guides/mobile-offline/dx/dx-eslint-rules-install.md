---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f701a49592773ef175a8bec3115af0c375a35580deff45d9dc76f1c318be697
title: Install ESLint Rules for Mobile Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-eslint-rules-install.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-eslint-rules-install.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe51731fedf79bc56c40ff2ed93f12e09105d5a295b9cb34b0ad3af51258f23a
products:
  - Mobile App
---

# Install ESLint Rules for Mobile Lightning Web Components

We’ve created ESLint rules to help you develop code that works with mobile and offline Lightning web components. You can install them on your development machine and run them on your source code.

The ESLint rules flag violations for:

- Apex usage
- Offline GraphQL feature limitations
- Offline GraphQL hard limits

The ESLint rules are documented in the [ESLint Plugin LWC Mobile GitHub repository](https://github.com/salesforce/eslint-plugin-lwc-mobile/tree/main/src/rules).

The ESLint rules are a plugin that you install using a package manager, such as NPM or Yarn.

**note:** Use Terminal (or your command line tool of choice) to run all commands from **the root directory** of your Lightning web components project.

1.  Install the node project dependencies.

    **NPM**

    ```nolang
    npm install --save-dev @salesforce/eslint-plugin-lwc-mobile
    ```

    **YARN**

    ```nolang
    yarn add --dev @salesforce/eslint-plugin-lwc-mobile
    ```

2.  The default configurations use the flat config format, which is compatible with ESLint 9 and later. To integrate `recommendedConfigs` into your flat configuration, you should spread this collection of preset configurations into your configuration array.

    **eslint.config.js**

    ```nolang
    // eslint.config.js
    const { defineConfig } = require("eslint/config");
    const lwcMobilePlugin = require("@salesforce/eslint-plugin-lwc-mobile");

    module.exports = defineConfig([
        {
            plugins: {
                "@salesforce/lwc-mobile": lwcMobilePlugin,
            },
            extends: [...lwcMobilePlugin.recommendedConfigs],
        },
    ]);
    ```

    **eslint.config.mjs**

    ```nolang
    // eslint.config.mjs
    import js from '@eslint/js';
    import lwcMobilePlugin from "@salesforce/eslint-plugin-lwc-mobile";

    export default [
        { plugins: { "@salesforce/lwc-mobile": lwcMobilePlugin } },
        js.configs.recommended,
        ...lwcMobilePlugin.recommendedConfigs,
    ];
    ```

    **ESLint 8 and earlier (Legacy Config)**

    Configurations for legacy ESLint now use extensions with the `-legacy` suffix. For instance, to enable static analysis on all `.js` files within your Lightning Web Components using the `eslint-plugin-lwc-mobile` plugin, extend the`plugin:@salesforce/lwc-mobile/recommended-legacy` ESLint configuration within your `.eslintrc.json` file.

    ```nolang
    {
        "extends": ["eslint:recommended", "plugin:@salesforce/lwc-mobile/recommended-legacy"]
    }
    ```

- **[Use ESLint Rules in Visual Studio Code](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-eslint-rules-vscode.md)**


    The ESLint rules for warnings against Lightning web components are displayed in Visual Studio (VS) Code where your code violates them. The rules map to distortions that affect your code. The popup for a rule violation includes a link to documentation for the rule.
