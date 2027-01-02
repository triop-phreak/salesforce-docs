---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82818c23cf37a2f92775ec230ec69dc50cff826a6cfe154192b7ba1960cef748
title: Install the Komaci Static Analyzer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-validate-lwc-offline-installation.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline-installation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27d35123a4710e21099854deabaa977f073db5fc6fe0059e579deae3a5068e19
products:
  - Mobile App
---

# Install the Komaci Static Analyzer

The Komaci static analyser is an ESLint plugin that you install using a package manager, such as NPM or Yarn.

**note:** Use Terminal (or your command line tool of choice) to run all commands from **the root directory** of your Lightning web components project.

1.  Add the Komaci Static Analyzer plugin and its dependencies to the development dependencies of your project.

    **NPM**

    ```nolang
    npm install --save-dev @salesforce/eslint-plugin-lwc-graph-analyzer
    ```

    **YARN**

    ```nolang
    yarn add --dev @salesforce/eslint-plugin-lwc-graph-analyzer
    ```

2.  Install all project modules and dependencies locally in the project.

    **NPM**

    ```nolang
    npm install
    ```

    **YARN**

    ```nolang
    yarn install
    ```

3.  Configure your project to use the new plugin.

    Configuration depends on your ESLint version. Add your configuration at the root directory of your LWC "tree", which by default resides at force-app/main/default/lwc/.

    **ESLint 9 and later (Flat Config)**

    Use the `recommended` config in your eslint.config.js and eslint.config.mjs file.

    **eslint.config.js**

    ```nolang
    // eslint.config.js
                            const { defineConfig } = require("eslint/config");
                            const lwcGraphAnalyzerPlugin = require("@salesforce/eslint-plugin-lwc-graph-analyzer");

                            module.exports = defineConfig([
                            {
                            plugins: {
                            "@salesforce/lwc-graph-analyzer": lwcGraphAnalyzerPlugin,
                            },
                            extends: [lwcGraphAnalyzerPlugin.configs.recommended],
                            },
                            ]);
    ```

    **eslint.config.mjs**

    ```nolang
    // eslint.config.mjs
                            import js from '@eslint/js';
                            import lwcGraphAnalyzerPlugin from '@salesforce/eslint-plugin-lwc-graph-analyzer';

                            export default [
                            {
                            plugins: {
                            '@salesforce/lwc-graph-analyzer': lwcGraphAnalyzerPlugin
                            }
                            },
                            js.configs.recommended,
                            lwcGraphAnalyzerPlugin.configs.recommended
                            ];
    ```

    **ESLint 8 and earlier (Legacy Config)**

    The configurations for legacy ESLint are now found in extensions with the `-legacy` suffix. An example of this is the following`.eslintrc.json` file, which sets up the `eslint-plugin-lwc-graph-analyzer` plugin using the `recommended-legacy` configuration:

    ```nolang
    {
        "extends": ["eslint:recommended", "plugin:@salesforce/lwc-graph-analyzer/recommended-legacy"]
    }
    ```

    **note:** If you have an .eslintignore configuration in your project, do **not** add an entry to ignore HTML files. This causes the plugin to skip linting on LWC bundles that include HTML templates. There are a number of Komaci-based static analysis rules that apply specifically to the HTML template of a Lightning web component bundle.
