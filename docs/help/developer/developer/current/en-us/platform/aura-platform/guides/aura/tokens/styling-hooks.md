---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b4ad1bc710f9c17b65ee01cb6ceed7f977d864622baa38c96312ab341bf5d7b
title: Replace Design Tokens with Styling Hooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/tokens/styling-hooks.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/styling-hooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bf40eb7598792b3eee3a252cb12d83cf9581088ebd3f2440fe311e01485f3ae
products:
  - Salesforce Platform
---

# Replace Design Tokens with Styling Hooks

If you use design tokens to customize the styling of your Aura components, use SLDS global styling hooks instead. Custom components that use design tokens still work, but they no longer receive updates after LWC API version 61.0. By using styling hooks, you can cleanly adopt future product innovations and updated web accessibility standards.

## Replace Design Tokens with Styling Hooks

Directly replace design tokens with `--slds` styling hooks in your Aura CSS file.

```nolang
/* Aura Custom Component CSS */
.THIS .my-custom-container {
  background-color: var(--slds-g-color-surface-container-1);
}
```

Most of the customization options provided by design tokens are available with SLDS global styling hooks. For a full list of global styling hooks, see the [Global Styling Hooks Reference](https://www.lightningdesignsystem.com/platforms/lightning/reference/).

## Styling if Styling Hooks are Unavailable

Only Lightning Experience supports the latest global styling hooks. In containers such as Experience Cloud sites, newer styling hooks, such as the `--slds-g-color-*` styling hooks, aren’t available. To accommodate containers that can’t access these styling hooks, include an `--lwc` custom property as a fallback. Use this solution only if the component is expected to run in a container that doesn’t support styling hooks.

Convert a design token to an `--lwc` property by adding `--lwc` as a prefix to the design token name. For example, instead of `t(colorTextBrand)`, use `var(--lwc-colorTextBrand)`.


## Example

This example shows an Aura CSS file for a custom component that uses a design token to override the component’s background color.

```nolang
/* Aura CSS using an Aura token to override*/
.THIS .my-custom-container {
  background-color: t(cardColorBackground);
}

```

The best replacement is the new `--slds-g-color-*` styling hooks. However, in this case the container can’t access newer styling hooks. So this example replaces the design token by referencing a global color styling hook and also an `--lwc` property that’s derived from the original design token.

```nolang
/* Aura Custom Component CSS */
.THIS .my-custom-container {
  background-color: var(--slds-g-color-surface-container-1, --lwc-cardColorBackground);
}
```

**See Also**  


-   [Salesforce Lightning Design System: Styling Hooks](https://www.lightningdesignsystem.com/platforms/lightning/styling-hooks/)

