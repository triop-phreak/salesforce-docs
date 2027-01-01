---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c1393223c96ae03f85c8047975044eae93b1f413193599b5b22543dec9401b0
title: Use --dxp Styling Hooks in Custom Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-apply-hooks.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-apply-hooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e1cc875085004f9c5e6d4ffb0cfce5e74da461d5a555004519ce15e0f40ec0f
products:
  - Experiences
---

# Use `--dxp` Styling Hooks in Custom Components

To build a custom Lightning web component for your site that uses the design system, use the appropriate `--dxp` styling hooks.

**tip:** We recommend using `--dxp` styling hooks to make general changes across the components in your site. But if the `--dxp` branding defaults don’t provide exactly what you need, you can use `--slds-c` and `--slds-g-color` styling hooks to fine-tune the appearance of individual components where necessary.

This sample shows the code for a custom combobox component.

```nolang
<template>
  <input type="text">
  <ul>
    <li>Option 1</li>
    <li>Option 2</li>
  </ul>
</template>
```

To ensure that the input looks similar to other Lightning base components that also respond to branding changes, the CSS must reference the `--dxp` styling hooks as follows.

```nolang
input {
  border-color: var(--dxp-g-neutral);
}

input:focus {
  border-color: var(--dxp-g-brand);
}
```

**important:** Values of CSS custom properties are resolved at the time of evaluation. For example, let’s say you have a CSS custom property that references another CSS custom property. If you update the value of the latter CSS custom property in a lower scope, the value of the former CSS custom property doesn’t reflect the new value.

**See Also**

- [Text `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-text.md)
- [Color `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-color.md)
- [Site Spacing `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-spacing.md)
- [How `--dxp` Styling Hooks Map to Theme Panel Properties](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-map.md)
