---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d34c58cdec9d3773705cef0bdc252fea14cb987ad5bffe975c23eb61f4aae07b
title: How Branding Works in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0caea4a9b4bc0ab51d3acbc01accffa4f273dcad57b9fc0d5d281d5bc5f0302
products:
  - Experiences
---

# How Branding Works in LWR Sites

With the Lightning Web Runtime (LWR) design system, you can modify base and custom Lightning web components to achieve a consistent look and feel across your LWR site. The system uses `--dxp` styling hooks, which map to properties in the Theme panel, to help you more easily apply branding to your entire site.

## What Are `--dxp` Styling Hooks?

Styling hooks use CSS custom properties, which are variables within your CSS that cascade to all descendents within the scope of a selector. `--dxp` styling hooks are a reduced set of custom properties that map to the lower-level component styling hooks, so you can set a single hook that affects many individual components at once.

These hooks are used in the base components that come with LWR templates, and can also be used in your custom Lightning web components, which means that you can brand your entire site much more quickly.

## What Are the Theme Panel Properties?

The Theme panel in Experience Builder provides several branding properties that let you declaratively control the color, image, text, and site spacing of your site.

![The Theme panel](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding.png)

In the Colors tab, you can create color palettes that differ from the main site colors, and apply them to specific sections of the page. And in the Images tab, you can select images from a Salesforce CMS workspace to create a logo or a browser icon (favicon).

![Color Palettes menu](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding1.png)

From the Text tab, you can set different base font size values for mobile and desktop sites. You can also select from dynamic font styles, headings, and decorations for all types of text, including links and buttons. And in the Site Spacing tab, you can adjust your site’s maximum content width, section padding, and section column and component spacing for desktop and mobile views.

![Text and Site Spacing menu](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding2.png)

## How Do `--dxp` Styling Hooks and Theme Panel Properties Work Together?

Each property in the Theme panel in Experience Builder maps to one or more `--dxp` styling hooks. So if you update a property in the Theme panel, the system automatically updates any Lightning web components that use the hooks associated with that property.

For example, let’s say you want to develop a custom button component that uses branding properties from the Theme panel. In this case, to use the site’s Brand Color as the background color of the button, the component references the `--dxp-g-brand` global styling hook.

![Theme menu](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding4.png)

```xml
.my-custom-button-component {
  background-color: var(--dxp-g-brand);
  color: var(--dxp-g-brand-contrast);
}
```

Now, whenever a user updates the Brand Color property in the Theme panel, the system instantly updates the background color of the button component.

**See Also**

- [_Video_: Style LWR Sites with Custom Variables](https://youtu.be/yzzWOaqT4KQ)
- [`--dxp` Styling Hooks in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks.md)
- [How `--dxp` Styling Hooks Map to Theme Panel Properties](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-map.md)
