---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9312dd455cbc7903b33236a4213fd3ea482fb0d24492fe1674f306f453a8a6f
title: Use Lightning Design System Design Tokens (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-design-tokens.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-design-tokens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127c8f97dc530351953158f7726d6130e85e5705b74595a68bfb928b653e5b82
products:
  - Salesforce Platform
---
# Use Lightning Design System Design Tokens (Deprecated)

**important:** The SLDS [design tokens](https://v1.lightningdesignsystem.com/design-tokens/) are still present and work normally in SLDS 1 themes, but aren't included in SLDS 2 themes. SLDS 2 replaces design tokens with a system of CSS custom variables called global styling hooks.

The Salesforce Cosmos theme uses SLDS 2. To reflect the Salesforce Cosmos theme or a custom SLDS 2 theme’s styling in your custom components, use the [accent category global styling hooks](https://www.lightningdesignsystem.com/2e1ef8501/p/591960-global-styling-hooks/t/867457a887) to define accent colors in your components. By using these hooks instead of design tokens, your components can adapt to the brand colors featured in the org's Themes and Branding settings. The global styling hooks can work with SLDS 1 and SLDS 2 themes, including custom themes based on SLDS 2.

See these resources for help preparing your components for use in SLDS 2 themes.

- [Brand Your Org in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.brand_your_org_in_lightning_experience.htm&type=5)
- [Transition to SLDS 2](https://www.lightningdesignsystem.com/2e1ef8501/p/8184ad-transition-to-slds-2)
- [Get Started > Developers](https://www.lightningdesignsystem.com/2e1ef8501/p/547b38-developers)
- [Styling Hooks Developer Best Practices](https://www.lightningdesignsystem.com/2e1ef8501/p/319e5f-styling-hooks/b/607020)

Even if you aren't planning to transition to SLDS 2 yet, we recommend that you use global color styling hooks instead of design tokens, where possible, to align with the [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/) 2.1 color contrast standards. See [Lightning Design System: Migration Guide](https://v1.lightningdesignsystem.com/accessibility/color-contrast/migration-guide/).

Design tokens are named entities that store visual design attributes, such as margins and spacing values, font sizes and families, or hex values for colors.

Lightning web components can use any [SLDS 1 design token marked Global Access](https://v1.lightningdesignsystem.com/design-tokens/).

**note:** If you get the error: `No TOKEN named {tokenName} found`, you're probably using a token that isn't marked Global Access. Either use a global token or use a [custom Aura design token](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-aura.md).

Previously, to reference a design token in your Lightning web component’s CSS, you used the `--lwc-` prefix and reference the token name in `camelCase`. This syntax works in SLDS 1, but not SLDS 2.

This example shows how to reference the SLDS 1 `spacingSmall` token.

```css
/* myWebComponent.css */
div {
  margin-right: var(--lwc-spacingSmall);
}
```

This example shows how to use an equivalent `spacing` global styling hook that works with SLDS 1 and SLDS 2.

```css
/* myWebComponent.css */
div {
  margin-right: var(--slds-g-spacing-2);
}
```

**note:** At compile time, we replace the variables with their actual values, which means that at run time, references to the variables don’t work. For example, you can’t use the standard APIs `CSSStyleDeclaration.getPropertyValue()` or `CSSStyleDeclaration.setPropertyValue()` on the variables.

**See Also**

- [Lightning Design System: Global Color Styling Hooks](https://v1.lightningdesignsystem.com/accessibility/global-color-styling-hooks/)
