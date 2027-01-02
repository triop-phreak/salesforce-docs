---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a2b09c5dacdd29cab5ee1db99d28a99d67f2d058e041282b59ebeea8fa773af
title: Use Lightning Base Component Design Variations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-variants.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-variants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17d8998f3aaddbc95e646730ef33ea306a03d6205f279980645ae72bf552e1e3
products:
  - Salesforce Platform
---
# Use Lightning Base Component Design Variations

Many Lightning base components have several design variations. Each design variation gives a component a different look.

Base component design variations correspond to variations in Lightning Design System (SLDS). For example, `lightning-button` supports design [variations](https://v1.lightningdesignsystem.com/components/buttons/#Variations) that apply different colors for text and background to the buttons.

If a base component has design variations, it has a `variant` attribute. Use the `variant` attribute to pick the design variation.

This example creates a button with the `brand` design variation, which provides a blue background color on the button.


```html
<lightning-button
  variant="brand"
  label="Submit"
  title="submit form"
  onclick={handleClick}
></lightning-button>
```

If you don’t specify `variant`, or if you specify an unsupported value, the component uses the default value. For `lightning-button`, the default variant is `neutral`.

If you don’t see a design variation that you like, or if a component doesn’t have a `variant` attribute, use [Lightning Design System classes](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds.md) to achieve the styling you want.

For example, to apply a margin utility class to the `lightning-button` base component, use `class="slds-m-left_medium"`.


```html
<lightning-button
  variant="brand"
  label="Submit"
  title="submit"
  onclick={handleSubmit}
  class="slds-m-left_medium"
></lightning-button>
```

You can also apply utility classes to elements nested in some base components. In this example, the body of the `lightning-card` base component uses the `slds-p-horizontal_small` padding utility class.

```html
<lightning-card title="Hello">
  <lightning-button label="New" slot="actions"></lightning-button>
  <p class="slds-p-horizontal_small">Card Body (custom component)</p>
  <p slot="footer">Card Footer</p>
</lightning-card>
```

If you can’t find a suitable design variation or SLDS class, consider using [styling hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties.md).

**tip:** View the design variations and interactive examples for base components in the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/).
