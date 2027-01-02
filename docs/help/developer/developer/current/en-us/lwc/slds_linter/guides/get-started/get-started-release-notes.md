---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d02c606732c452dcecfa9a3b69f0d6799543eb4f26a253aac568122620460403
title: Release Notes for SLDS Linter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/slds_linter/guides/get-started/get-started-release-notes.md
canonical_url: https://developer.salesforce.com/docs/platform/slds-linter/guide/get-started-release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03d88e75fd106f43965eeeda9937cc1aa868b867077426ebd96f1097ca622ef3
products:
  - Salesforce Platform
---
# Release Notes for SLDS Linter

Here are the new and changed features in recent updates of SLDS Linter.

## 2.0.0 (November 16, 2026)

- **NEW:** (Beta) SLDS Linter now supports linting for React component files. Analyze JSX, TSX, and CSS files against Salesforce Lightning Design System 2 (SLDS 2) rules.  
  The ESLint React plug-in checks for SLDS styling compliance in React components, including fixed CSS class names, styles defined directly in components, and CSS written with styled-components. It identifies issues in the code and provides suggestions to better align your code with SLDS 2 guidelines. It can also apply the suggestions in bulk across your repository and automatically fix your code.

  Use the React plug-in in these ways:

  - Via SLDS Linter: This is the recommended approach. Use SLDS Linter, which includes the React plug-in, to automatically validate JSX and TSX files.
  - Via ESLint: Install the React plug-in and add its recommended configuration to your ESLint configuration file.

  **note:** SLDS Linter support for linting React component files is a beta service that is subject to the Beta Services Terms at [Agreements \- Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

  See [Use SLDS Linter for React Component Files (Beta)](https://developer.salesforce.com/docs/platform/slds-linter/use/use-work-with-react-component-files.md)

- **NEW:** SLDS Linter now provides richer, more descriptive validation messages when it detects hard-coded values. Each message includes one or more contextual details about the component, element, selector, UI state, and parent container where the issue occurs. SLDS Linter uses these details to provide more accurate styling hook recommendations, making it easier to locate and fix violations.

  Example without additional context.

  `Consider replacing the #ff0000 static value with an SLDS 2 styling hook that has a similar value: {{newValue}}.`

  Example with additional context.

  `The "lightning-button" component in hover state uses the “#ff0000” static value for the “background-color” CSS property. Consider replacing the static value with an SLDS 2 styling hook that has a similar value: {{newValue}}.`

- **CHANGE:** SLDS Linter now accurately replaces hard-coded color values that include opacity or transparency with the equivalent SLDS styling hooks. When you run the `lint` command with the `--fix` option, SLDS Linter replaces these values with the equivalent styling hooks and uses the `color-mix()` CSS function to apply opacity to the styling hook value.

  In this example, `rgba(181,54,45,0.7)` is a hard-coded color value with `0.7` indicating 70% opacity.

  ```
  .demo
  {
   color: rgba(181,54,45,0.7);
  }
  ```

  Now in this revised example, SLDS Linter replaces the hard-coded value with the `--slds-g-color-palette-red-40` styling hook to specify the color. The `color-mix()` function applies 70% opacity by mixing the styling hook value with 30% transparency. The hard-coded value is retained as a fallback.

  ```
  .demo
  {
   color: color-mix(in oklab, var(--slds-g-color-palette-red-40, #b5362d), transparent 30%);
  }
  ```

## 1.2.0 (February 26, 2026)

NEW: The `no-deprecated-classes-slds2` rule now validates both CSS and HTML files. Previously, it validated only HTML files.

## 1.1.0 (January 12, 2026)

- **CHANGE:** Review linter validation results easily in the ESLint `stylish` output format. This human-readable output provides a clear and organized view of validation issues in your terminal, helping you identify and resolve issues efficiently.

  This example shows the SLDS Linter validation results before the change.

  ![Screenshot showing Linter validation results in terminal before the ESLint `stylish` format is applied.](https://developer.salesforce.com/media/slds_linter/linter_validation_results_before_ESLint.png)

  This example shows the SLDS Linter validation results in the ESLint `stylish` format.

  ![Screenshot showing Linter validation results in terminal in the ESLint `stylish` format.](https://developer.salesforce.com/media/slds_linter/linter_validation_results_after_ESLint.png)

- **FIX:** We fixed some under-the-hood issues.

## 1.0.7 (November 26, 2025)

**NEW:** Easily configure additional plug-ins along with ESLint to lint your code. The `.eslint.config.mjs` configuration file includes a new `sldsCssPlugin()` helper function. This function facilitates the integration of ESLint with other plug-ins, such as the CSS plug-in (`@eslint/css`), while maintaining all the required dependencies. For more information, see [Use SLDS Linter with Custom Configuration Files](https://developer.salesforce.com/docs/platform/slds-linter/guide/use-custom-config-files.html).

## 1.0.6 (November 20, 2025)

**FIX:** We fixed some under-the-hood bugs.

## 1.0.5 (November 6, 2025)

**FIX:** SLDS Linter now identifies all valid SLDS 2 styling hooks correctly. Previously, some valid styling hooks were incorrectly reported as violations.

## 1.0.4 (November 4, 2025)

**FIX:** You can now configure the ESLint plug-in to lint CSS files by providing the ESLint recommended rules and SLDS 2 rules in the same configuration. Previously, configuring both sets of rules together resulted in an error.

## 1.0.3 (October 24, 2025)

**FIX:** We fixed some under-the-hood bugs.

## 1.0.2 (September 25, 2025)

- **NEW:** We’re excited to announce that SLDS Linter is now integrated into Salesforce Code Analyzer.  
  That means you can use Code Analyzer via the CLI or the VS Code extension to scan your code against SLDS Linter rules. This integration provides these benefits.

  - Run all SLDS Linter rules within Salesforce Code Analyzer alongside its suite of other powerful engines and rules rather than running separate tools.
  - Integrate SLDS Linter analysis into your CI/CD pipelines to detect code violations during check-ins and builds.
  - Use the [Code Analyzer VS Code extension](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/analyze-vscode.html) to see violations indicated by squiggly line highlights.
    For more information, see [Use SLDS Linter Rules with Salesforce Code Analyzer](https://developer.salesforce.com/docs/platform/slds-linter/use/use-work-with-code-analyzer.md).

- **NEW**: The `lwc-token-to-slds-hook` rule reports instances where deprecated `--lwc` tokens are used in the code. For more information, see [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html).

## 1.0.1 (September 23, 2025)

**CHANGE:** To provide a unified linting experience, we migrated these Stylelint-based rules to ESLint.

- `enforce-component-hook-naming-convention`
- `enforce-sds-to-slds-hooks`
- `no-hardcoded-values-slds2`
- `no-slds-class-overrides`
- `no-slds-private-var`
- `no-unsupported-hooks-slds2`
- `reduce-annotations`
- `no-slds-namespace-for-custom-hooks`
- `no-sldshook-fallback-for-lwctoken`
- `no-important-tag`

This migration was possible because ESLint version 9.0.0 and later supports Cascading Style Sheet (CSS) files, along with HTML and Component (CMP) files. The rules continue to work the same as before.
For information about the rules, see [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html)

## 0.5.3 (September 4, 2025)

- **NEW:** The `no-hardcoded-values-slds2` rule now validates the `line-height` CSS property.  
  For more information, see [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html#no-hardcoded-values-slds2).

* **CHANGE:** You can now get faster results when you execute the `lint` and `report` commands. We’ve improved file scanning performance by optimizing glob pattern resolution and directory traversal.

## 0.5.2 (August 26, 2025)

**FIX:** When you run SLDS Linter, the Stylelint extension now correctly processes CSS files. This includes files that contain the `font-weight` CSS property with a nonnumerical value assigned to it.

In this example, the `font-weight` CSS property is set to the nonnumerical value `bold`. After this fix, the Stylelint extension processes these instances correctly.

```
.myRule
{
    font-weight: bold;
    display: inline-block;
}
```

## 0.5.1 (August 14, 2025)

- **NEW:** The `no-hardcoded-values-slds2` rule validates several additional shorthand CSS properties.

  - `outline`, `outline-width`, `outline-color`
  - `border-width`
  - `margin`
  - `padding`
  - `max-height`, `min-height`
  - `max-width`, `min-width`

- **FIX:** When you run the `lint` command with the `--fix` option, it correctly fixes issues identified when multiple hard-coded values are assigned to the `padding` or `margin` CSS properties.

  In this example, four values of `16px` are assigned to the `padding` property.

  ```
  padding: 16px 16px 16px 16px;
  ```

  Previously, while replacing the hard-coded values with styling hooks, SLDS Linter recursively nested the styling hooks.

  ```
  // Before

  padding: var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, var(--slds-g-spacing-4, 16px))))))))))))) 16px 16px 16px;
  ```

  After the fix, SLDS Linter correctly replaces each hard-coded value with a styling hook, and retains the hard-coded value as fallback.

  ```
  // After

  padding: var(--slds-g-spacing-4, 16px) var(--slds-g-spacing-4, 16px) var(--slds-g-spacing-4, 16px) var(--slds-g-spacing-4, 16px);
  ```

## 0.5.0 (August 1, 2025)

- **NEW**: We’re excited to announce that SLDS Linter now supports ESLint version 9.0.0 and later. This upgrade provides these improvements.

  - Flat Config Support: Full support for ESLint’s new flat config system. Enables ‌integration with modern JavaScript projects using ESLint version 9.0.0 and later.
  - Continued Legacy Config Support: For projects using ESLint version 8.x, the plug-in maintains backward compatibility with the legacy configuration, allowing a phased migration.
  - Simplified Import: The ESLint plug-in offers a simple import mechanism from the root (`@salesforce-ux/eslint-plugin-slds`), and it automatically adapts to your ESLint configuration type (legacy or flat).

  After this upgrade, if you emit the custom configuration file for the ESLint plug-in, it creates an `.eslint.config.mjs` file. Use this file the same way as before.  
  For more information, see [Use SLDS Linter with Custom Configuration Files](https://developer.salesforce.com/docs/platform/slds-linter/guide/use-custom-config-files.html).

- **CHANGE**: If you emit the custom configuration file for the Stylelint plug-in, it now creates a `.stylelint.config.mjs` file. Use this file the same way as before.  
  Previously, the `emit` command generated a `.stylelintrc.yml` file.  
  For more information, see [Use SLDS Linter with Custom Configuration Files](https://developer.salesforce.com/docs/platform/slds-linter/guide/use-custom-config-files.html).

- **FIX**: Only the `no-deprecated-classes-slds2` rule reports deprecated SLDS 2 classes as issues. The `no-slds-class-overrides` rule no longer reports these classes as overrides. Previously, the `no-deprecated-classes-slds2` and `no-slds-class-overrides` rules reported deprecated SLDS 2 classes as issues.

  In this example, `slds-is-focused` is a deprecated SLDS 2 class. The `no-deprecated-classes-slds2` rule reports it as an error.

  ```
  .THIS .slds-is-focused
  {
   border-color: 1px solid var(--slds-g-color-border-success-2)
  }
  ```

- **FIX**: When you run the `lint` command with the `--fix` option, the `reduce-annotations` rule no longer removes these SLDS Validator annotations.

  - `@sldsValidatorIgnoreNextLine`
  - `@sldsValidatorAllow`
  - `@sldsValidatorIgnore`

- **FIX**: The ESLint and Stylelint plug-ins now show validation issues in plain text format. Previously, ‌issues were displayed as composite values.

  This example shows a validation issue displayed as composite values before the fix.

  ```
  {"message":"slds-button--brand has been retired. Update it to the new name slds-button_brand.","suggestions":["slds-button_brand"]}
  ```

  This example ‌shows a validation issue displayed as plain text after the fix.

  ```
  "slds-button--brand has been retired. Update it to the new name slds-button_brand."
  ```

## 0.3.0 (July 7, 2025)

NEW: Use the `no-slds-namespace-for-custom-hooks` rule to identify custom styling hooks that use the `--slds` or `--sds` namespace. To differentiate between custom styling hooks and SLDS styling hooks, create the identified custom styling hooks in your namespace.  
For more information, see [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html).

NEW: The `no-sldshook-fallback-for-lwctoken` rule  
reports instances where `--slds` styling hooks are provided as fallback values for `--lwc` tokens. To fix these instances, replace the `--lwc` token with a suitable `--slds` styling hook. Retain the `--lwc` token as the fallback value.
For more information, see [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html).

NEW: The `enforce-component-hook-naming-convention` rule reports `--slds-c` component-level styling hooks that use a deprecated naming convention. Keep in mind that component-level styling hooks are only available in SLDS 1.  
For more information, see [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html) in the _SLDS Linter Developer Guide_ and [Styling Hooks](https://www.lightningdesignsystem.com/2e1ef8501/p/319e5f-styling-hooks) on the SLDS 2 website.

NEW: The `no-hardcoded-values-slds2` rule reports instances of hard-coded values that specify font weight. The rule recommends suitable styling hooks as replacements for the hard-coded values.  
For more information, see [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html).

**Example**

Existing code:

Here, ‌`700` is a hard-coded value that specifies the font weight.

```
.THIS .example-1
{
  font-weight:700
}
```

Recommended code:

Use the `--slds-g-font-weight-7` styling hook to specify the font weight. Retain `700` as the fallback value.

```
.THIS .example-1
{
  font-weight: var(--slds-g-font-weight-7, 700);
}
```

NEW: For each Stylelint rule, you can now define the CSS properties that you want ‌the rule to validate. In the `.stylelintrc.yml` configuration file, use the `propertyTargets` option to define the required CSS properties for each rule. This is an optional configuration to list specific CSS properties. By default, all ‌CSS properties are validated.

**Example**

For the `no-hardcoded-values-slds2` rule, the `propertyTargets` option is set to validate two CSS properties: `color` and `background-color`.

```
//.stylelintrc.yml
slds/no-hardcoded-values-slds2:
        - true
        - severity: warning
        - propertyTargets:
            - color
            - background-color
```

FIX: We updated multiple Stylelint rules to stop reporting valid fallback values as issues. Each rule no longer reports these fallback values.

- `enforce-sds-to-slds-hooks`: `--sds` styling hooks
- `lwc-token-to-slds-hook`: `--lwc` tokens
- `no-deprecated-token-slds1`: `t()` or `token()` functions
- `no-slds-var-without-fallback`: SLDS styling hooks
- `no-unsupported-hooks-slds2`: deprecated SLDS styling hooks

**Example**

These examples show fallback values that were previously reported as issues. With this fix, these values are valid and no longer reported by SLDS Linter.

```
// Previously, using --sds-g-color-border-1 as fallback value was reported

.THIS .container
{
  border-color: var(--slds-g-color-border-1, var(--sds-g-color-border-1))
}

// Previously, using --lwc-colorBackgroundAlt as fallback value was reported

.THIS .container
{
  background-color:var(--slds-g-color-surface-container-1,var(--lwc-colorBackgroundAlt));
}

// Previously, using t(fontSize3) as fallback value was reported

.THIS .container
{
   font-size: var(--slds-g-font-size-base, t(fontSize3))
}
```

FIX: The `no-hardcoded-value-slds2` rule correctly identifies the complete hard-coded value specified for the `box-shadow` property as one value instead of multiple, separate values. If the hard-coded value has a matching styling hook, use the recommendation to update your code.

**Example**

Existing code:

In this example, `0 0 1.5px 0 #00000017, 0 1.4px 1.5px 0 #00000017, 0 -1px 1px 0 #00000009` is the hard-coded value ‌specified for the `box-shadow` property. Before this fix, the rule reported individual parts of the value, such as `#00000017, 1.4px,` as an issue.

```
.shadow-multi-down-1
{
  box-shadow: 0 0 1.5px 0 #00000017, 0 1.4px 1.5px 0 #00000017, 0 -1px 1px 0 #00000009;
}
```

After this fix, the rule identifies the entire hard-coded value as a single value and reports it.

Recommended Code:

Replace the hard-coded value with the suggested `--slds-g-shadow-1` styling hook.

```
.shadow-multi-down-1
{
  box-shadow: var(--slds-g-shadow-1)
}
```

FIX: Previously, the `no-slds-class-overrides` rule reported instances of SLDS classes in any location within a selector. The rule now correctly reports only instances where SLDS classes are specified at the end of the selector.

**Example**

This example uses the .`slds-box_small` SLDS class in the middle of the selector. Before this fix, we identified this location of a class in the middle as an issue.

```
// Before .slds-box_small is reported as slds class override (FALSE positive)

.THIS .slds-box_small .box-title
{
  color: var(--slds-g-color-palette-blue-10)
}
```

This example uses the `.slds-box_border` SLDS class at the end of the selector. After this fix, only the location of a class at the end of a selector is correctly identified as an issue.

```
// Now .slds-box_border will be reported as slds class override

.THIS .slds-box_small .slds-box_border:hover
{
  .border-color: var(--slds-g-color-palette-hot-orange-40)
}
```

## 0.2.2 (June 25, 2025)

NEW: SLDS Linter is now compatible with Stylelint version 16.21.0 and later. The `rules` property is added to the `.stylelintrc.yml` configuration file for compatibility.

## 0.2.0 (June 5, 2025)

FIX: The `no-unsupported-hooks-slds2` rule now reports all types of deprecated styling hooks. The rule identifies global, shared, and kinetics styling hooks.

This example uses a deprecated component styling hook. Before this fix, we identified only these instances.

```
 .div-modal-cls
 {
 --slds-c-breadcrumbs-spacing-inline-start: 1rem;
 }
```

This example uses deprecated global styling hooks. After this fix, we also identify these instances.

```
/* Global hooks */

.global-example
{
  --slds-g-color-border-base-2: #dddbda;
  --slds-g-color-border-base-3: #c9c7c5;
  border: 1px solid var(--slds-g-color-border-base-2);
}

```

## 0.1.9 (May 7, 2025)

- NEW: SLDS Linter now identifies styling hooks that don’t have a fallback value provided.  
  The new rule `slds/no-slds-var-without-fallback` captures the variables that contain these styling hooks and recommends the fallback value to be used.  
  Adding a fallback is important for your code to work properly in multiple environments, like SLDS 2 and SLDS 1.
  For more information, see the [SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/reference/reference-rules.md) topic.

- FIX: The `no-hardcoded-values-slds2` rule now identifies only instances in which a hard-coded value is used in the code. If the hard-coded value is used as a fallback value along with an SLDS 2 styling hook, it isn’t captured as an issue in the SLDS Linter report.

  In this example, a hard-coded value is used as a standalone value in the code. This instance is captured as an issue.

  ```
  .THIS .site-tos-container
  {
    height: 32px;
  }
  ```

  In this example, a hard-coded value is used as a fallback value along with the `--slds-g-sizing-9` styling hook. This instance isn’t captured as an issue.

  ```
  .THIS .site-tos-container
  {
    height: var(--slds-g-sizing-9, 32px);
  }
  ```

## 0.1.7 (April 24, 2025)

- NEW: SLDS Linter now validates components and styling hooks based on the new `@salesforce-ux/sds-metadata` package. This package consolidates design system metadata in a single location so you can easily access and integrate the latest metadata and improve consistency and performance.

- CHANGE: The `no-hardcoded-values-slds2` rule is enhanced to support the conversion between `px` and `rem` units of measurement. For each `px` or `rem` value present in your code, SLDS Linter now converts the value from one unit to the other and suggests SLDS 2 styling hooks that work for both values.
