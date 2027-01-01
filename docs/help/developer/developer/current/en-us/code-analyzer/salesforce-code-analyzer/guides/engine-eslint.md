---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26199db2931eac2770b58d9a17404722c7dbc7af234f71c0c36d234dfa84a538
title: ESLint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/engine-eslint.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-eslint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ccd44db714b7478328e84a4cd0a23992f3c2f655dcac48183cc33c7d7361610
products:
  - Salesforce Platform
---
# ESLint

ESLint is a popular linting tool for JavaScript, TypeScript, and LWC. It provides numerous static-analysis rules that help developers write quality code.

Code Analyzer v5 currently [supports both ESLint v8 and v9](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-eslint.md#how-code-analyzer-supports-both-eslint-v8-and-v9). Unless specifically called out, the rest of this topic assumes you're using the v9 ESLint configuration.

## Available ESLint Rules

Run this command to view details about all the ESLint rules bundled with Code Analyzer.

```bash
sf code-analyzer rules --rule-selector eslint --view detail
```

For details about the bundled rules, see:

- [ESLint rules for JavaScript](https://eslint.org/docs/latest/rules/)
- [TypeScript-ESLint rules for TypeScript](https://typescript-eslint.io/rules/)
- [ESLint-LWC rules for JavaScript Lightning Web Components](https://github.com/salesforce/eslint-plugin-lwc)
- [Salesforce Lightning Design System (SLDS) 2](https://www.npmjs.com/package/@salesforce-ux/eslint-plugin-slds). (Scroll down to the "Supported Rules" section for the list of included rules.)

For information on how to modify the settings of these bundled ESLint rules, such as their severity or tags, see [Customize Your Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md).

### Analyze React Components

Use the ESLint engine to identify issues in JSX accessibility standards, optimized component lifecycle management, and strict linting configurations for hooks and syntax best practices.

- **[ESLint Plugin React](https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules)**: Governs JSX syntax, automatically validates component display names, and prevents unstable nested components to streamline UI logic
- **[ESLint Plugin React Hooks](https://react.dev/reference/eslint-plugin-react-hooks)**: Maintains the integrity of functional components by enforcing Rules of Hooks and verifying reactive values in dependency arrays
- **[Accessibility Rules (jsx-a11y)](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/main/docs/rules)**: Identifies accessibility gaps during development, such as missing alt text for images, incorrect form label links, and non-interactive elements used as buttons without ARIA roles

To analyze files by using the React rule within the ESLint engine, run:

```bash
   sf code-analyzer rules --rule-selector eslint:React
```

**note:** All react rules use the React tag

We recommend enabling React rules if your project uses React for web development. JavaScript rules alone don’t catch React-specific issues and can report false positives. Code Analyzer automatically ignores Lightning Web Components (LWC) rules for `.jsx` and `.tsx` files. If your standard `.js` files contain React logic, disable LWC rules to prevent false positives.

Use the `disable_react_base_config` property in the `code-analyzer.yml` file to configure the execution of the React rules for the code base. The React rules are enabled by default.

```
engines:
  eslint:
    disable_lwc_base_config: false
    disable_javascript_base_config: false
    disable_react_base_config: false
    auto_discover_eslint_config: false

```

## Add Custom ESLint Configuration and Rules

ESLint itself, outside of the Code Analyzer context, is highly configurable. For example, you can disable rules, change whether an existing rule is a warning or an error, add custom rules, and more. You typically use a configuration file to change the configuration. ESLint provides [many options](https://eslint.org/docs/latest/use/configure/configuration-files) for the name of the configuration file, but for simplicity, this document assumes it's called `eslint.config.js`.

By default, Code Analyzer doesn't use your ESLint config file because it can conflict with the base configuration of the bundled rules. If you want to apply your ESLint config file, then either directly specify it with the `eslint_config_file` option or set the `auto_discover_eslint_config` option to `true` in your Code Analyzer configuration file. This example shows how to configure the file using an absolute path; you can also specify its location relative to the `config_root` top-level option:

```yml
engines:
  eslint:
    eslint_config_file: /Users/jdoe/configs/eslint.config.js
```

Alternatively, you can specify that Code Analyzer dynamically find the ESLint configuration file:

```yml
engines:
  eslint:
    auto_discover_eslint_config: true
```

If Code Analyzer finds an ESLint config file, it automatically attempts to merge it with base configurations associated with the built-in rules. Let's look at a few examples to see how this works.

- You update your `eslint.config.js` configuration file and change an existing ESLint rule to be an error rather than a warning. Code Analyzer honors this change and reflects the new severity; you can see this change by running `sf code-analyzer rules --rule-selector eslint:RuleName`. As with all Code Analyzer rules, you can then override this severity by updating the `code-analyzer.yml` file.
- You add a [custom ESLint rule](https://eslint.org/docs/latest/extend/ways-to-extend), Code Analyzer automatically adds it to the list of ESLint rules that you can view and run. And you can then modify the settings of this custom rule, such as its severity or tags, just like you can modify all the other rules that Code Analyzer knows about.

  As a convenience, Code Analyzer automatically adds the `Custom` tag to custom rules. Run this command to see all the custom ESLint rules:

  ```bash
  sf code-analyzer rules --rule-selector eslint:Custom
  ```

## How Code Analyzer Merges Its Base ESLint Config With Your Config

Here are additional details about how Code Analyzer automatically attempts to merge its base ESLint configuration with an ESLint configuration file that it finds in your workspace.

The ESLint v9 flat configuration is essentially an array of configuration objects. When Code Analyzer finds an ESLint configuration file, it appends the objects in the file to the base Code Analyzer configuration objects. If within this array, one of your configuration objects references a plugin that's also referenced by one of Code Analyzer's base configuration objects, then Code Analyzer attempts to resolve the potential conflict using this strategy:

- If the version of the plugin referenced by Code Analyzer's base config is greater than or equal to the version of the same plugin referenced by your configuration, then your configuration's plugin is replaced with Code Analyzer's.
- If the version of the plugin referenced by Code Analyzer's base config is less than the version of the same plugin referencd in your configuration, then the plugin in the base Code Analyzer configuration is replaced with yours.

This strategy resolves most conflicts, but it doesn’t always work. If you find an `eslint` engine error associated with your configuration, then you can disable Code Analyzer's base configuration and use only your own. Do this by setting the appropriate `disable_*_base_config` option to `true` in your `code-analyzer.yml` file.

For example, set `disable_lwc_base_config` to `true` to disable the base LWC rules for JavaScript files.

```yml
engines:
  eslint:
    auto_discover_eslint_config: true
    disable_lwc_base_config: true
```

## How Code Analyzer Supports Both ESLint v8 and v9

As discussed in the [ESLint documentation](https://eslint.org/docs/latest/use/migrate-to-9.0.0#flat-config), ESLint v9 introduced a new configuration file called `eslint.config.js` that has a different format from the legacy (v8) file (`.eslintrc.json`), which is now deprecated. Code Analyzer, however, currently supports both ESLint v8 and v9. Read on to learn how Code Analyzer determines which ESLint version to use.

In general, if Code Analyzer detects legacy v8 ESLint configuration files, it uses ESLint v8 to run the `eslint` rules. If it finds the new v9 flat configuration files, it uses ESLint v9 instead. If no ESLint configuration files are found, Code Analyzer defaults to using ESLint v9.

But depending on whether you're using a `code-analyzer.yml` file, and have set values for the `eslint` engine options in the file, then these general rules might not apply. Here's a breakdown of the different scenarios.

**Scenarios:**

- **You don't use a `code-analyzer.yml` configuration file**

  If you aren't using a `code-analyzer.yml` file, Code Analyzer defaults to using ESLint v9 to run the `eslint` rules, even if you have legacy v8 ESLint configuration files in your workspace. This happens because, without a `code-analyzer.yml` file, the `auto_discover_eslint_config` option defaults to `false`, which means that Code Analyzer doesn't search for or apply any ESLint configuration files in your workspace.

- **You do use a `code-analyzer.yml` configuration file**

  If you're using a `code-analyzer.yml` file, then there are a few different scenarios to determine whether Code Analyzer uses ESLint v8 or v9.

  - You set the `auto_discover_eslint_config` option to `true`. Here's how Code Analyzer determines which ESLint version to use, in order:

    - If Code Analyzer discovers a legacy (v8) file (such as `.eslintrc.json`), then it uses ESLint v8.
    - If Code Analyzer discovers a new (v9) flat config file (such as `eslint.config.js`), then it uses ESLint v9. Code Analyzer ignores any `.eslintignore` files.
    - If Code Analyzer doesn't find any configuration files, but finds a legacy `.eslintignore` file, then it uses ESLint v8.
    - If Code Analyzer doesn't find any configuration files or a `.eslintignore` file, then it uses ESLint v9.

  - You set the `eslint_config_file` to an ESLint configuration file.

    - If you set it to a legacy (v8) file, such as `.eslintrc.json`, then Code Analyzer uses ESLint v8.
    - If you set it to a new (v9) flat file, such as `eslint.config.js`, then Code Analyzer uses ESLint v9.

  - You set the `eslint_ignore_file` to an ignore file (used only in v8) and `eslint_config_file` to `null`.

    - Code Analyzer uses ESLint v8.

## ESLint Configuration Reference

You can configure the ESLint engine with the settings listed in this table. See [Customize the Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md) for details on how to apply the settings.

| Field | Type | Description |
| --- | --- | --- |
| `disable_engine` | boolean | Whether to turn off the 'eslint' engine so that it is not included when running Code Analyzer commands. Default value is `false`. |
| `eslint_config_file` | string | Your project's main ESLint configuration file. May be an absolute path or a path relative to the config_root. If null and auto_discover_eslint_config is true, then Code Analyzer will attempt to discover/apply it automatically. We currently support both flat and legacy ESLint configuration files, but will be removing support for legacy eslintrc ESLint configuration files in the coming months. See https://eslint.org/docs/latest/use/configure/configuration-files to learn more. Default value is `null`. |
| `eslint_ignore_file` | string | Your project's legacy ".eslintignore" file. May be an absolute path or a path relative to the config_root. If null and auto_discover_eslint_config is true, then Code Analyzer will attempt to discover/apply it automatically. Legacy ".eslintignore" files are currently only supported with ESLint v8 when used alongside of legacy ESLint configuration files. We will be removing support for ESLint v8 and this field in the coming months. Therefore, we recommend that you instead supply the files that you wish to ignore within a flat ESLint configuration file, specified by the eslint_config_file field. See https://eslint.org/docs/latest/use/configure/ignore to learn more. Default value is `null`. |
| `auto_discover_eslint_config` | boolean | Whether to have Code Analyzer automatically discover/apply any ESLint configuration and ignore files from your workspace. Default value is `false`. |
| `disable_javascript_base_config` | boolean | Whether to turn off the default base configuration that supplies the standard ESLint rules for JavaScript files. The base configuration for JavaScript files adds the rules from the "eslint:all" configuration to Code Analyzer. See https://eslint.org/docs/latest/rules for the list of rules. Default value is `false`. |
| `disable_lwc_base_config` | boolean | Whether to turn off the default base configuration that supplies the LWC rules for JavaScript files. The base configuration for LWC adds the rules from the "@salesforce/eslint-config-lwc/recommended" and "plugin:@lwc/lwc-platform/recommended" configurations to Code Analyzer. See https://github.com/salesforce/eslint-config-lwc and https://www.npmjs.com/package/@lwc/eslint-plugin-lwc-platform. Default value is `false`. |
| `disable_slds_base_config` | boolean | Whether to turn off the default base configuration that supplies the SLDS rules for Lightning Web Components and Aura Components. The base configuration for SLDS adds the rules from the "plugin:@salesforce-ux/eslint-plugin-slds/recommended" configuration to Code Analyzer. See https://www.npmjs.com/package/@salesforce-ux/eslint-plugin-slds Default value is `false`. |
| `disable_typescript_base_config` | boolean | Whether to turn off the default base configuration that supplies the standard rules for TypeScript files The base configuration for TypeScript files adds the rules from the "plugin:@typescript-eslint:all" configuration to Code Analyzer. See https://typescript-eslint.io/rules and https://eslint.org/docs/latest/rules for the lists of rules. Default value is `false`. |
| `disable_react_base_config` | boolean | Whether to turn off the default base configuration that supplies the React/JSX rules for .jsx and .tsx files The base configuration for React adds the rules from the "eslint-plugin-react" configuration to Code Analyzer. See https://www.npmjs.com/package/eslint-plugin-react for the list of rules. Default value is `false`. |
| `file_extensions` | object | Extensions of the files in your workspace that will be used to discover rules. To associate file extensions to the standard ESLint JavaScript rules, LWC rules, or custom JavaScript-based rules, add them under the 'javascript' language. To associate file extensions to the standard TypeScript rules or custom TypeScript-based rules, add them under the 'typescript' language. To associate file extensions to standard LWC HTML rules, Component (CMP) rules, or custom HTML rules, add them under the 'html' language. To associate file extensions to CSS or SCSS rules, add them under the 'css' language. To allow for the discovery of custom rules that are associated with any other language, then add the associated file extensions under the 'other' language. Default value is `{"javascript": [".js", ".cjs", ".mjs", ".jsx"], "typescript": [".ts", ".tsx"], "html": [".html", ".htm", ".cmp"], "css": [".css", ".scss"], "other": []}`. |

