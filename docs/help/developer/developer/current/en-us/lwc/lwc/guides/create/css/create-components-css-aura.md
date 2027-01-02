---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 427b120b915ffb62e9e7e494c828ec2bfac81501dc0341d4d3b27363b1d53a96
title: Use Custom Aura Tokens
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-aura.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-aura.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b35e3e664bcdf3a1b903b9fd60f2e9b4d14c45e5c262b02d027d5a2d191bb72
products:
  - Salesforce Platform
---
# Use Custom Aura Tokens

A Lightning web component’s CSS file can use a custom Aura token that's created in your org or installed from an unmanaged package.

**important:** Salesforce recommends that you use [Styling Hooks](https://www.lightningdesignsystem.com/platforms/lightning/styling-hooks/) instead of design tokens if possible. While existing design tokens still work in SLDS 1, styling hooks are the future of customization for Lightning web components and Aura components.

Capture the essential values of your visual design into custom Aura tokens. Define a token value once and reuse it in your Lightning component’s CSS. Tokens make it easy to ensure that your design is consistent, and even easier to update your design as it evolves.

**tip:** Since Winter '24, we recommend that you use global color styling hooks instead of custom Aura tokens, where possible, to align with the [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/) 2.1 color contrast standards. See [Lightning Design System: Migration Guide](https://www.lightningdesignsystem.com/accessibility/color-contrast/migration-guide/).

Create a custom Aura token in the Developer Console by creating a Lightning Tokens bundle. For example, this tokens bundle has a custom Aura token called `myBackgroundColor`.

```html
<aura:tokens>
  <aura:token name="myBackgroundColor" value="#f4f6f9" />
</aura:tokens>
```

Custom Aura tokens aren’t new, but now you can use them in a Lightning web component’s CSS file by using the standard `var()` CSS function. Prepend `--c-` to the custom Aura token.

```css
/* myLightningWebComponent.css */
color: var(--c-myBackgroundColor);
```

**See Also**

- [Lightning Aura Components Developer Guide: Defining and Using Tokens](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/tokens_using.htm)
- [SLDS 1: Global Color Styling Hooks](https://v1.lightningdesignsystem.com/accessibility/global-color-styling-hooks/)
