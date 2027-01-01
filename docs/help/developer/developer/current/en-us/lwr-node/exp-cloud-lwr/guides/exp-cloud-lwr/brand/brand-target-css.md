---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 987592577b7a4a4d49c5cec4677bef72a113cbc1097655f5c7b7a3a18f7ba8c6
title: Override Component Branding in LWR Sites with Custom CSS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-target-css.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-target-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da1497edea831c8881c1ecba54763ceb48484fc36d054d6d92c6beb0dd228ec3
products:
  - Experiences
---

# Override Component Branding in LWR Sites with Custom CSS

Occasionally, styling hooks are insufficient to style a component exactly the way you want. In this situation, you can use CSS selectors to target and style preapproved “parts” within a component.

**warning:** Use custom CSS sparingly and avoid targeting DOM elements without a part attribute. Doing so is brittle because changes to the component’s internal DOM structure is likely to break hard-coded CSS selectors. Additionally, Salesforce Customer Support can’t help resolve any issues with custom CSS.

## Target Component Instances

Every component has a `data-component-id` attribute with a unique value per component instance. Using this value, you can easily target the component instance and override styling hooks or add new CSS altogether.

To determine the exact attribute value of a component, inspect the DOM of your app—for example, with Chrome DevTools.

Let’s say a section on the page has the HTML markup `<community_layout-section data-component-id="section-adfb">`. This code sample uses the value to override the component’s default styling.

```nolang
<style>
  [data-component-id="section-adfb"] {
    --dxp-g-warning: #ff9966;
    --dxp-g-warning-contrast: #fff;
    border: 2px dashed #000;
  }
</style>
```

You can also specify a custom CSS class on a component’s property panel to target that component.

![Style tab showing the Custom CSS section](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_custom_css.png)

## Target Parts Within a Component

Most components are made up of many DOM elements, which means that you can style a specific element or part within a component. Component parts are exposed by DXP with the following format:

```nolang
<div part="dxp-[component]-[part]">Some element</div>
```

You can expose parts from your custom components using the same format. For example, a custom hero component could look like this:

```nolang
<template>
  <div class="hero-background">
    <h1>My hero text</h1>
    <button part="some-partner-hero-primary-button">Main button</button>
    <button part="some-partner-secondary-button">Secondary button</button>
  </div>
</template>
```

And you can target either button with a CSS attribute selector, as follows:

```nolang
<style>
  [part="some-partner-hero-primary-button"] {
    --dxp-g-brand: red;
    --dxp-g-brand-contrast: white;
    transition: background-color 2s ease-in;
  }
</style>
```

**note:** In the previous code sample, you would avoid targeting the `h1` or `hero-background` class because they don’t have a defined part.

If you want to target a part within a specific component instance, you can combine the part selector with a `data-component-id` selector, as follows:

```nolang
<style>
  [data-component-id="custom-hero-cd0b"] [part="some-partner-hero-primary-button"] {
    --dxp-g-brand: red;
    --dxp-g-brand-contrast: white;
    transition: background-color 2s ease-in;
  }
</style>
```

