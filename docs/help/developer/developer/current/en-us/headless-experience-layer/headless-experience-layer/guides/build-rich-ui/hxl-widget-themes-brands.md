---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76e4dae05201e24fd6bf4ce8a62534dc1cc7b58f2d47323f2227fe394b597519
title: Widget Themes and Brands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-widget-themes-brands.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c0e225b0bba7a703ae16d8383749ae3330e15a7abf26e03239bb029040f4ba7
products:
  - Salesforce Platform
---
# Widget Themes and Brands

Use brands to keep your widgets visually consistent across surfaces where Headless Experience Layer (HXL) renders them. Select an existing brand or create your brand at the widget level in HXL Widget Builder. Your brand then cascades as a theme across all requested components and applies to all HXL surfaces.

## How HXL Widget Branding and Theming Works

A widget contains the components, layout, and data bindings that define its user interface (UI). The brand you create or select provides supported visual values, such as your brand’s primary color.

When a widget renders, HXL applies your brand from the widget root to the components in the widget. Components use values that apply to their variant and visual role.

For example, the primary color that you set for a brand can affect primary elements throughout a widget. The same brand value can affect multiple components because HXL applies themes consistently at the widget level.

This model keeps the widget composition separate from its visual identity:

- The widget bundle defines the UI.
- The brand defines supported visual styling.
- HXL applies the brand values when the widget renders.
- The brand values cascade to the components within the widget.

## Brand Your Widget

Use HXL Widget Builder to create a brand for a widget. When you create and save brands in the builder, they're available for use in all of your widgets in your My Brands panel.

When you select or create a brand in HXL Widget Builder, HXL associates that brand with the widget.

![An example My Brands panel with MyBrand1 and New Brand tiles](https://developer.salesforce.com/media/widget-theme-brand-MyBrands-example.png)

### Set the Primary Brand Color

To create or edit a brand, start by choosing a primary color in HXL Widget Builder. HXL applies the primary color to applicable visual roles throughout the widget.

A primary color change applies to the entire widget. You can't set a different primary color for an individual button, text element, or container in the same widget.

The available brand properties can expand over time. Use the properties available in HXL Widget Builder and [HXL Components Reference](https://developer.salesforce.com/docs/platform/reference/about-hxl-components.md).

### Choose Accessible Brand Colors

Expand your brand by selecting secondary, tertiary, and other supporting colors. To ensure accessibility for all of your users, be sure to follow [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/).

## Create a Brand in HXL Widget Builder

In Widget Builder, follow these steps to create a new brand and set the primary brand color.

![An example My Brands panel New Brand window with light mode and dark mode tabs and a Save Brand button](https://developer.salesforce.com/media/widget-theme-brand-MyBrands-color.png)

1. Click **My Brands**.
2. Click **New Brand**. The Colors panel opens.
3. On the Light Mode tab, click the color picker under **Primary > Background**.
4. Select a primary brand color.
5. Copy the HEX value.
6. Click **Done**.
7. Click the **Dark Mode** tab.
8. Click **Primary > Background**.
9. Paste the HEX value you copied earlier.
10. Click **Done**.
11. To customize the typography, click **Typography**, and then select a font and heading sizes.
12. To customize borders and spacing, click **Borders & Spacing**, and then select a border weight and radius values.
13. In Save Brand, give your brand a name.
14. Click **Save Brand**.

![An example brand in Dark Mode with a primary background color of HEX value #FFEF13](https://developer.salesforce.com/media/widget-theme-brand-darkMode.png)

## Edit an Existing Brand

To edit an existing brand, you interact separately with the Colors, Typography, and Borders & Spacing panels to customize that brand’s properties.

![An example My Brands > Colors panel with callouts on Colors (1), Typography (2), and Borders & Spacing (3)](https://developer.salesforce.com/media/widget-brand-theme-mybrand-callouts.png)

1. Click **My Brands**.
2. Select an existing brand.
3. Depending on what you want to edit, click **Colors (1)**, **Typography (2)**, or **Borders & Spacing (3)**.
4. After you make changes on one property panel, click **Save Brand** before moving to the next.

## Understand Brand Values and Component Variants

HXL themes a complete widget rather than an individual component instance. A widget-level brand provides predictable styling across the widget:

- Components that use the same visual role inherit the same applicable brand value.
- Component variants determine how a component uses an inherited value.
- A change to a brand can affect every applicable component in the widget.

For example, a component that uses a primary visual role can inherit the brand's primary color. A component that uses a text visual role can inherit the brand's text color. The exact visual result depends on the component and its variant.

While brands and themes are set at the global widget level and cascade across surfaces, you can theme variants as needed.

### Understand Brand Values and Component Variants

A brand provides high-level values that HXL maps to widget components. HXL doesn't expose component internals as individual theme settings.

Use component variant mappings in [HXL Components Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/about-hxl-components.html) to identify the brand settings for each component, and when a component’s primary, secondary, error, or default variant uses a brand color or text setting.

For example, to edit a button’s background color for the destructive setting, edit its Danger background color.

![An example button component’s Danger color mapping, used in error and destructive actions](https://developer.salesforce.com/media/widget-theme-brand-danger.png)

To edit a component variant’s brand setting, follow these steps in HXL Widget Builder.

### Example

Following the container [HXL Components Reference Design Guidelines](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/container.html#design-guidelines), edit a container component’s error background color to **#ED17AD**.

1. Click **My Brands**.
2. Select an existing brand. (Alternatively, click **New Brand**.)
3. Click **Colors**.
4. Click **Danger**.
5. Paste the **#ED17AD** HEX value.
6. Click **Save Brand**.

## Keep Brands Consistent Across Widgets

Reuse a brand when multiple widgets need the same visual identity. Update the brand in HXL Widget Builder instead of maintaining separate style definitions in each widget bundle.

Use separate brands when widgets require distinct visual identities. Each widget inherits only the brand that you associate with that widget.

## See Also

- [Build Rich UI Experiences with HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-rich-ui.md)
- [HXL Components Reference](https://developer.salesforce.com/docs/headless-experience-layer/reference/about-hxl-components.md)
