---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e84a1589cac27f9d737d7f6a507fa832217ba0c0d187a0db460bc61c04ff8ba
title: --dxp Styling Hooks in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-hooks.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c37f3b7d6f2cd53330b105c43b487a4225d0089804f6e0bf4386fa15447d5d0
products:
  - Experiences
---

# `--dxp` Styling Hooks in LWR Sites

With `--dxp` styling hooks, you can set a single hook that affects both base and custom Lightning web components throughout your LWR site in Experience Cloud.

The Salesforce Lightning Design System (SLDS) provides many [styling hooks](https://www.lightningdesignsystem.com/platforms/lightning/styling-hooks/) that give granular control over how each base component looks. Styling hooks use [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties), which are variables within your CSS that cascade to all descendents within the scope of a selector. For example, the [lightning-button](https://www.lightningdesignsystem.com/components/buttons/#Styling-Hooks-Overview) component uses the styling hook `--slds-c-button-color-background` to change its background color. You can define the hook in any selector.

```nolang
<style>
  /**
   * Scoped to the root of the document and all its descendant elements.
   */
  :root {
    --slds-c-button-color-background: peachpuff;
  }

  /**
   * Scoped to any element with the class applied and all its descendant elements
   */
  .container {
    --slds-c-button-color-background: peachpuff;
  }
</style>
```

But with this system, accurately reflecting your brand across every component in your site, including associated variations and states, often requires updating hundreds of styling hook definitions.

In contrast, `--dxp` styling hooks are a reduced set of custom properties that map to the lower-level component styling hooks, so you can set a single hook that changes many individual components at once. For example, setting the `--dxp-g-brand` hook affects the background color of the button, the link color, and the input border color on focus.

![--dxp-g-brand affecting background color](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_hooks.png)

Root is the background color of the container, with root-contrast as the foreground color. Each color pairing must maintain an acceptable contrast ratio for accessibility.

![Color pairings with contrast](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_hooks2.png)

Any container can inherit styles (default) or define new styles. If a scoped container sets its own root (background color), remember to reevaluate all other `--dxp` hooks to make sure that they’re accessible against the new root.

**tip:** We recommend using `--dxp` styling hooks to make general changes across the components in your site. But if the `--dxp` branding defaults don’t provide exactly what you need, you can use `--slds-c` and `--slds-g-color` styling hooks to fine-tune the appearance of individual components where necessary.

```nolang
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/salesforce-lightning-design-system.min.css?{​ versionKey }” />
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/dxp-site-spacing-styling-hooks.min.css?{​ versionKey }” />
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/dxp-styling-hooks.min.css?{​ versionKey }” />
<link rel=“stylesheet” href=“{​ basePath }/assets/styles/dxp-slds-extensions.min.css?{​ versionKey }” />

<style>
  .mycontainer {
    /** Use --dxp-g to make broad changes **/
    --dxp-g-root: #1a1b1e;
    --dxp-g-root-contrast: #fff;
    --dxp-g-brand: #5eb4ff;
    --dxp-g-brand-contrast: #fff;
    --dxp-g-neutral: #76716b;
    --dxp-g-neutral-contrast: #fff;

    /** Use --slds-c to fine-tune where necessary **/
    --slds-c-button-color-background: peachpuff;
  }
</style>
```

- **[Color `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-color.md)**


    In Experience Builder, the Colors tab is divided into families of colors that each have a specific use case along with a scale of possible values. With these properties, you can adjust the color values for the entire page or for any section within the page. When one of these color values is defined, other colors are subsequently derived and mapped to the individual base components.

- **[Text `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-text.md)**


    Extensive text branding properties make it easy to control the styling of the headings, body, button, link, and forms text used throughout your site.

- **[Site Spacing `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-spacing.md)**


    Site spacing allows you to customize the global spacing settings for your site. These styling hooks combine to provide a consistent spacing experience across each page.
