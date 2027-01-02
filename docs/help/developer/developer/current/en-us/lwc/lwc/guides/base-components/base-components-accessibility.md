---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60dbe70f4d0c24a1191ef4a7005ff310680d72b9340e672dcc321ee85dc5dbb9
title: Base Components Accessibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-accessibility.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-accessibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3154cfeb4b227627100e027d0a3691820fa0da11faf0b7d0988e66a2529e6cf6
products:
  - Salesforce Platform
---
# Base Components Accessibility

Salesforce is committed to building performant and accessible base components. Base components that provide UI elements contain accessible HTML markup from Lightning Design System (SLDS). They follow W3C standard and best practices for interactive components, including keyboard behavior and management of ARIA roles and properties. Using base components provide a great starting point for building your own interactive and accessible components.

## ARIA Authoring Support

Base components implement SLDS blueprint markup that follow the [W3C ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/) to provide standard accessibility requirements. By using ARIA attributes when necessary, base components ensure a consistent experience across devices. Following user interaction, these components also update their ARIA attributes automatically to reflect the new state. For example, the `lightning-accordion` base component toggles between `aria-hidden="true"` and `aria-hidden="false"` depending whether an accordion section is hidden or displayed. The `lightning-input` base component appends the `aria-describedby` attribute to the `input` element when a validation error is displayed.

Base components also use ARIA properties and roles to make content accessible to assisistive technologies. For example, the `lightning-breadcrumbs` base component uses `aria-label="Breadcrumbs"` and `role="navigation"` to provide semantic meaning to the content. Since this component doesn't use the `ul` and `li` HTML elements, the component uses `role="list"` and `role="listitem"` to ensure that the individual links are presented as an item within the larger list context.

With base components, you can also use ARIA attributes to build your own accessible user interfaces. For more information about the ARIA attributes available for each component, see the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/).

## Color Usage

Base components conform to SLDS color guidelines, which meet or exceed the [Web Content Accessibility Guidelines (WCAG) 2.1 AA standards](https://www.w3.org/TR/WCAG21/) for contrast. Based on SLDS blueprints, base components such as `lightning-button` provide variants that change the color of the component based on its purpose. For example, use the `success` variant for a green background color or the `error` variant for a red background color. In cases where a variant isn't available, you can also use [SLDS styling hooks](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-custom-properties.md) to customize the colors across base components consistently.

## Forms and Inputs

Base components provide an accessible implementation of input fields and forms. [Input components](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-all.md#input) include `lightning-input`, `lightning-combobox`, `lightning-select`, and more. These components follow the WCAG guidelines, such as for predictable input ([3.2.2](https://www.w3.org/WAI/WCAG22/quickref/?versions=2.2&showtechniques=321%2C332%2C322&currentsidebar=%23col_customize#on-input)) and input assistance ([3.3](https://www.w3.org/WAI/WCAG22/quickref/#consistent-help)).

By using the [input components](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-all.md#input) and [form-based components](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-all.md#forms), you get these accessible requirements.

- Labeling controls with the `<label>` element and other mechanisms such as WAI-ARIA and `title` attribute to identify each form control
- Grouping controls with the `<fieldset>` and `<legend>` elements to group and associate related form controls.
- Form instructions guide users to complete the form and individual form controls.
- Input validation ensures users can undo changes and confirm data entry before submitting data.

## Images and Visuals

For images and icons, base components provide attributes for your text-based alternatives, which follow the [WCAG 1.1.1](https://www.w3.org/WAI/WCAG22/quickref/?versions=2.2&showtechniques=149%2C111#non-text-content) guideline for non-text content. For example, `lightning-avatar` and `lightning-icon` include an `alternative-text` attribute for your description. The `lightning-avatar` base component passes down this description to the `alt` and `title` attributes on the `img` element. To visually hide the description, the `lightning-icon` base component renders the description using the `slds-assistive-text` SLDS class.

**See Also**

- [SLDS: Accessibility Overview](https://www.lightningdesignsystem.com/accessibility/overview/)
