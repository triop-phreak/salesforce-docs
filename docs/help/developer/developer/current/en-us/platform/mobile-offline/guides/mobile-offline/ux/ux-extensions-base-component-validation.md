---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f355019ff6ec186777e5b86fd2d7fdd5a1d61ce5168011a2169b00510ea9ce
title: Validate Your Base Component References
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/ux/ux-extensions-base-component-validation.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-extensions-base-component-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ed360c7a3d96cfc9a364883efaa93c21bfd5e99eba9cfd76acdfd9759d5b65d
products:
  - Mobile App
---

# Validate Your Base Component References

Base components help you develop apps quickly. However, not all base components are designed for mobile environments. SLDS Linter or SLDS Validator for VS Code can help you determine the mobile readiness of the base components you use.

## What Are Mobile-Ready Components?

A component is considered mobile-ready if it meets the following conditions:

- The component renders correctly when displayed on a mobile device:

  - The component responds to fit within the reduced screen size.
  - The layout of component elements and controls remains sensible.

- The component doesn’t require interactions that are awkward when performed using touch-based input. For example, side-to-side scrolling is awkward or not supported on a narrow phone screen.
- The component doesn’t require constant connections to a server-side controller as you interact with it. For example, auto-suggest look-ups can require a new server request with every search term change you type.
- There are no known issues when the component is used in a non-desktop browser.

SLDS Linter and SLDS Validator use the same list of mobile-ready components used by the Component Reference. You can find documentation, examples, and specifications for all base components in the Component Reference of the [Lightning Component Library](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-component-library.html). Select a component, then click **Example**, **Documentation**, or **Specifications**.

## Work with SLDS Linter

SLDS Linter is the latest code analysis tool that helps to prepare your components for use in SLDS 2.

For more information, see the [SLDS Linter](https://developer.salesforce.com/docs/platform/slds-linter/overview) developer guide.

## Install SLDS Validator for VS Code

Base component validation requires SLDS Validator version 1.4.4 or later.

To install SLDS Validator, go to the extension page on [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforce-vscode-slds). For more information, see the [SLDS Validator](https://developer.salesforce.com/docs/platform/slds-validator/overview) developer guide.

## Enable or Disable SLDS Validator

You can globally enable or disable SLDS Validator. In VS Code Preferences, go to **Settings** | **Extensions** | **SLDS Validator** | **Salesforce-vscode-slds** | **Basic: Mobile Validation**.

## Validate Base Components in Your Code

While you're coding, SLDS Linter displays a yellow underline to highlight components that you need to update. In addition, SLDS Linter captures issues in a SARIF report. Fix validation issues automatically in bulk by running the lint command with the --fix option. Alternatively, review the issues in the report. If a recommendation is provided in the report, fix the code based on it. If there’s no recommendation, then remove the values that are causing the issue.

We recommend that you use SLDS Linter. But if you choose to use SLDS Validator, it places markers on components that are known to have mobile issues while you're coding. For example, SLDS Validator checks all base component references against its “mobile ready” list. This list shows components that function as well on a limited mobile screen as on a desktop. If the component isn’t on the list, the validator highlights the code that uses that component with a yellow underline. Any base component reference that doesn’t show the yellow underline is ready to go mobile.

To read details about the warning, hover your mouse over the highlighted code.

![Validation warning message for a base component](https://developer.salesforce.com/media/mobile-offline/slds_base_component_warning.png)

## Resolve Warnings

To avoid or address validation warnings, consider these options.

- Use only mobile-ready base components. To find these components:

  - Open the [Component Reference](https://developer.salesforce.com/docs/component-library).
  - Expand Filters.
  - Under Targets, choose **Salesforce Mobile App**. The filtered list shows only mobile-ready components.

    ![Component Reference filters for mobile-ready components](https://developer.salesforce.com/media/mobile-offline/componentref_show_filters.png)

* Update your existing Lightning web components to be mobile-ready. See:

  - [Follow Accessible Mobile Design Guidelines](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/mobile_a11y.html)
  - [Lightning Design System: Accessible Mobile Design Guidelines](https://lightningdesignsystem.com/accessibility/guidelines/mobile-design/)

* If you’re creating your first mobile-ready component, start with [Create Mobile-Ready Components](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux.md).
