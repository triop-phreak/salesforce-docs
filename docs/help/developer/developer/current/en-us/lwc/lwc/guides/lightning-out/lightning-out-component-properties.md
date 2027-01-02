---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bba25ada06962635d129dc57d3b41eaa16556c8619fbec0ce30007f25c5f967b
title: Set Component Styles and Properties in a Lightning Out 2.0 App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-component-properties.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-component-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13e1ad65310e5ce595b660b796ee13cc585cbb440cc90f75f94b10a27050c56a
products:
  - Salesforce Platform
---
# Set Component Styles and Properties in a Lightning Out 2.0 App

Tailor your Lightning Out 2.0 app to the specific branding requirements of an external app. Set Cascading Style Sheets (CSS) custom properties, including Salesforce Lightning Design System (SLDS) styling hooks, as style attributes directly in the context of the external app. You can also set or override values on other properties defined for your custom LWC component. This way, your embedded components can match the branding of any external app without changing individual component code.

## Overview

Recall that a Lightning Out 2.0 app includes Lightning Out 2.0 web components that mirror your embedded LWC components but run in the context of the host page. If you need a refresher, review [Understand Lightning Out 2.0 Architecture](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-architecture.md). This mirroring extends to most standard and custom attributes set on the Lightning Out 2.0 web component.

The `style` attribute has additional requirements. To set component styles in a Lightning Out 2.0 app, you must declare styles as [SLDS styling hooks](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-custom-properties.md) or other [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties) using the `--` prefix syntax. For example, `--slds-g-sizing-border-1` and `--custom-color` are both valid styles, but `background-color` and `font-size` aren’t.

Lightning Out 2.0 supports the same syntax for style values as Lightning Web Components, including values defined in imported CSS modules, SLDS styling hooks with fallback values, and hard-coded values.

Lightning Out 2.0 supports both [SLDS 1](https://v1.lightningdesignsystem.com/platforms/lightning/styling-hooks/#site-main-content) and [SLDS 2](https://www.lightningdesignsystem.com/2e1ef8501/p/319e5f-styling-hooks) styling hooks. However, the styling hooks must be compatible with your org themes and the custom LWC components that you embed. Always manually verify that your embedded LWC components have the desired look and feel.

Other supported standard attributes include:

- `autocapitalize`
- `autocorrect`
- `dir`
- `enterkeyhint`
- `inputmode`
- `lang`
- `spellcheck`
- `title`
- `translate`

Additionally, these standard aria attributes are supported.

- `aria-disabled`
- `aria-hidden`
- `aria-label`
- `aria-live`
- `aria-modal`
- `aria-pressed`
- `aria-valuemax`
- `aria-valuemin`
- `aria-valuenow`

All custom attributes are supported unless the attribute name starts with an underscore (`_`).

Passing an unsupported attribute doesn’t trigger compilation or run-time errors, but that attribute’s value isn’t set on the LWC component.

## Define Component Styles and Properties

To set component styles in a Lightning Out 2.0 app, make sure that a CSS stylesheet is defined for each of the embedded components. See [Style Components with CSS Stylesheets](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css.md). Always declare styles as [SLDS styling hooks](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-custom-properties.md) or other [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties) using the `--` syntax.

**tip:** To share CSS rules among the components, you can use a [common CSS module](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-share.md).

For example, here’s a CSS module file that declares style rules as CSS custom properties. Notice that it references an [SLDS 2 global styling hook](https://www.lightningdesignsystem.com/2e1ef8501/p/591960-global-styling-hooks/b/768d36) with a hard-coded fallback value.

```css
/* cssLibrary.css */
:host {
  --primary-color: rgb(242, 228, 242);
  --secondary-color: var(--slds-g-color-brand-base-30, #022ac0);
  --text-color: black;
}
```

The CSS file of the Lightning web component `c-my-embedded-component` imports the CSS module. The [SLDS 1 card component styling hooks](https://v1.lightningdesignsystem.com/components/cards/#Styling-Hooks-Overview) reference the properties defined in the CSS module.

```css
/* myEmbeddedComponent.css */
@import "c/cssStyles";

:host {
  /* Card styling hooks */
  --slds-c-card-color-background: var(--primary-color);
  --slds-c-card-text-color: var(--text-color);
  --slds-c-card-color-border: var(--secondary-color);
}
```

Here’s the HTML file for `c-my-embedded-component`, which is a custom wrapper for the standard `lightning-card` component.

```html
<!--myEmbeddedComponent.html -->
<template>
  <lightning-card>
    <h1>This is the body</h1>
  </lightning-card>
</template>
```

Here’s the JavaScript for `c-my-embedded-component`. The `@api` decorator is imported from `lwc`, so that the `cardBody` field is exposed as a public property. This custom property allows you to set the body text of the card from a parent component or the external host page.

```js
// myEmbeddedComponent.js
import { LightningElement, api } from "lwc";

export default class MyEmbeddedComponent extends LightningElement {
  @api cardBody = "Default card body.";
}
```

Here’s how `c-my-embedded-component` renders in an org that uses the Cosmos theme.

![c-my-embedded-component in Salesforce](https://developer.salesforce.com/media/lightning_out_style_salesforce.png '{"class": "image-sm"}')

After you set up the LWC components and their properties, if you haven’t already, [create your Lightning Out 2.0 app](https://help.salesforce.com/s/articleView?id=platform.lightning_out_build.htm&type=5). To the app, add the components that you want to embed into an external host page and save your changes.

## Set Component Properties in the Lightning Out 2.0 App Manager

You can set component styles and other properties in the [Lightning Out 2.0 App Manager](https://help.salesforce.com/s/articleView?id=platform.lightning_out_build.htm&type=5).

1. From the Lightning Out 2.0 App Manager in Setup, select **Edit App** from the actions dropdown next to the Lightning Out 2.0 app name. The Edit Lightning Out 2.0 App page opens.
2. Open the App Components tab.
3. Click ![Edit icon](https://developer.salesforce.com/media/edit_60.png '{"class": "image-icon-sm"}') in the Custom Properties cell for the custom component that you want to add properties to. Enter the properties and their values in JSON format. For example, to override values for `c-my-embedded-component`, enter `{"style": "--slds-c-card-color-background: var(--secondary-color); --slds-c-card-text-color: var(--slds-g-color-palette-cloud-blue-90, #CFE9FE) ; --slds-c-card-color-border:#8E030F;", "card-body": "Not the default card body."}`.
4. Save your changes.

Here’s how `c-my-embedded-component` renders on a host page with the custom property overrides specified.

![c-my-embedded-component on a host page with custom property overrides](https://developer.salesforce.com/media/lightning_out_style_host.png '{"class": "image-md"}')

## Set Component Properties Declaratively

Alternatively, directly edit the Lightning Out 2.0 app markup for that component on the host page. In the Lightning Out 2.0 web component for the embedded component, set a supported attribute with the override value.

For example, here’s the edited code for a Lightning Out 2.0 app that was generated with the Lightning Out 2.0 App Manager. `c-my-embedded-component` is referenced in the markup as `<c-my-embedded-component>`. All three properties declared in the CSS file of `c-my-embedded-component` are overwritten with new values. The `card-body` custom attribute is also set to `Not the default card body.`

```html
<script
  type="text/javascript"
  async=""
  src="https://MY_DOMAIN_NAME.my.salesforce.com/lightning/lightning.out.latest/index.iife.prod.js"
></script>
<lightning-out-application
  frontdoor-url="https://MY_DOMAIN_NAME.salesforce.com/secur/frontdoor.jsp?..."
  app-id="18_DIGIT_SALESFORCE_ID"
  components="c-my-embedded-component"
></lightning-out-application>
<c-my-embedded-component
  style="--slds-c-card-color-background: var(--secondary-color);
        --slds-c-card-text-color: var(--slds-g-color-palette-cloud-blue-90, #CFE9FE);
        --slds-c-card-color-border:#8E030F;"
  card-body="Not the default card body."
></c-my-embedded-component>
```

**note:** In true implementations, the `frontdoor-url` attribute value on the `lightning-out-application` isn’t set until run time. See [Set Up Authentication for Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=platform.lightning_out_auth.htm&type=5) in _Salesforce Help_.

## Set Component Properties Programmatically

Alternatively, programmatically generate the Lightning Out 2.0 app markup by using [Document Object Model (DOM) interface methods](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model).

For example, here’s the JavaScript that generates the equivalent markup as the example in the [Set Component Properties Declaratively](#set-component-properties-declaratively) section.

```js
const loScript = document.createElement("script");
loScript.src =
  "https://MY_DOMAIN_NAME.my.salesforce.com/lightning/lightning.out.latest/index.iife.prod.js";
loScript.async = true;
loScript.type = "text/javascript";
document.body.appendChild(loScript);

const loApp = document.createElement("lightning-out-application");
loApp.setAttribute(
  "frontdoor-url",
  "https://MY_DOMAIN_NAME.salesforce.com/secur/frontdoor.jsp?...",
);
loApp.setAttribute("app-id", "18_DIGIT_SALESFORCE_ID");
loApp.setAttribute("components", "c-my-embedded-component");
document.body.appendChild(loApp);

const loComp = document.createElement("c-my-embedded-component");
loComp.setAttribute(
  "style",
  "--slds-c-card-color-background: var(--secondary-color); --slds-c-card-text-color: var(--slds-g-color-palette-cloud-blue-90, #CFE9FE); --slds-c-card-color-border: #8E030F;",
);
loComp.setAttribute("card-body", "Not the default card body.");
document.body.appendChild(loComp);
```

## Current Style Limitations

Lightning Out 2.0 currently supports only CSS custom properties and SLDS styling hooks as style overrides. Other CSS properties aren’t passed from the host page into the iframe of the component, even if the component’s CSS file declares those properties.

For example, here’s the CSS file of a component.

```css
/* exampleComponent.css */

:host {
  --custom-magenta-color: #b50be3;
}

h1 {
  color: var(--custom-magenta-color);
  font-family: courier;
  font-size: 120%;
}
```

Here’s an attempt to override the embedded component’s styles on a host page.

```html
<script
  type="text/javascript"
  async=""
  src="https://MY_DOMAIN_NAME.my.salesforce.com/lightning/lightning.out.latest/index.iife.prod.js"
></script>
<lightning-out-application
  frontdoor-url="https://MY_DOMAIN_NAME.salesforce.com/secur/frontdoor.jsp?..."
  app-id="18_DIGIT_SALESFORCE_ID"
  components="c-example-component"
></lightning-out-application>
<c-example-component
  style="--custom-magenta-color: #8c23a8; font-family: cursive; font-size: var(--slds-g-font-scale-3);"
></c-example-component>
```

The CSS custom property `--custom-magenta-color` is successfully passed to the component inside the iframe. The `color` property of the component’s `h1` element references `--custom-magenta-color`. Therefore, when the component renders on the host page, the component’s `h1` text is colored`#8c23a8` instead of`#b50be3`.

However, the `font-family` and the `font-size` properties aren’t overridden because they aren’t CSS custom properties. When the component renders on the host page, the `font-family` of the`h1` element is still `courier`, and its `font-size` is still `120%`.

## Limitations on Other Component Properties

Here are other attributes and properties that you can’t pass from the host page to an embedded LWC component.

Blocked standard attributes:

- `accesskey`
- `autofocus`
- `draggable`
- `exportparts`
- `hidden`
- `inert`
- `nonce`
- `part`
- `slot`
- `tabindex`

Blocked aria attributes:

- `aria-activedescendant`
- `aria-controls`
- `aria-describedby`
- `aria-details`
- `aria-errormessage`
- `aria-flowto`
- `aria-labelledby`
- `aria-owns`

**See Also**

- [Style a Component](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-intro.md)
- [_Salesforce Help_: Build a Lightning Out 2.0 App](https://help.salesforce.com/s/articleView?id=platform.lightning_out_build.htm&type=5)
