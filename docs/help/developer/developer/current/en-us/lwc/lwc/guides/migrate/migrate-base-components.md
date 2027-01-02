---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5562d089f4d593dafecff98f6b8b7d2477e3b0e9020528cdf7caa23e60924a6
title: Migrate Base Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-base-components.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-base-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 680389aefd29eed9db64889eca7da8cb495a36f450b4914128a370fc33f69873
products:
  - Salesforce Platform
---
# Migrate Base Components

Base components are building blocks that Salesforce provides in the `lightning` namespace. Base components have a different syntax when you use them in the two programming models.

## Migrate Base Component Markup

This Aura component uses the `lightning:formattedText` base component.

```xml
<aura:component>
    <lightning:formattedText linkify="true" value="I like salesforce" />
</aura:component>
```

To migrate this markup to a Lightning web component:

- Replace `<aura:component></aura:component>` with `<template></template>`.
- Change the colon that separates the namespace and component name to a dash.
- Verify that the base component for Aura is also available as a Lightning web component. See the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference//).
- Change the camel case component name (`formattedText`) to a dash-separated name (`formatted-text`).
- Remove the `true` or `false` value on the boolean attribute. If present, a boolean attribute denotes that its value is `true`.
- Change the self-closing tag to a full closing tag (`</lightning-formatted-text>`).

Here’s the equivalent Lightning web component.

```html
<template>
  <lightning-formatted-text linkify value="I like salesforce"></lightning-formatted-text>
</template>
```

## Migrate Base Component Event Handlers

Most event handlers on Aura base components have a Lightning web component equivalent. This Aura component uses the `lightning:button` base component with the `onclick` event handler.

```xml
<aura:component>
    <lightning:button
      label="Submit"
      title="Submit record data"
      onclick="{! c.handleClick }" />
</aura:component>
```

To retrieve the label on the button that fired the `click` event, use `event.getSource()`.

```javascript
({
  handleClick: function (cmp, event, helper) {
    alert("You clicked: " + event.getSource().get("v.label"));
  },
});
```

Here’s the equivalent Lightning web component.


```html
<template>
  <lightning-button label="Submit" title="Submit record data" onclick={handleClick}>
  </lightning-button>
</template>
```

To get a reference to the component that dispatched the event, use the `event.target` property, which exposes public properties on the base component. For example, return the label on a clicked `lightning-button` component using `event.target.label`,

```javascript
import { LightningElement } from "lwc";
export default class MigrateButton extends LightningElement {
  clickedButtonLabel;

  handleClick(event) {
    this.clickedButtonLabel = event.target.label;
  }
}
```

If the base Aura component is wrapped with an HTML element so you can listen to an HTML event on the component, move the event handler to the base web component. For example, `lightning:input` supports several event handlers and it doesn’t support `onkeydown`. However, Aura enabled you to create a `div` wrapper to handle the `keydown` event.

```xml
<div onkeydown="{!c.handleKeyDown}">
  <lightning:input type="search" value="{!v.value}" onchange="{!c.handleChange}" />
</div>
```

Here’s the equivalent Lightning web component.


```html
<lightning-input
  value={val}
  label="Enter some text"
  onchange={handleChange}
  onkeydown={handleKeyDown}
>
</lightning-input>
```

Not all event handlers in Aura base components have a Lightning web component equivalent. For each base component’s specification, see the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference//).

## Migration Considerations

Base components for LWC provide a richer set of features than their Aura counterparts. Some base components might require more changes to migrate. Component differences are noted in [Base Components: Aura Vs Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-map-aura-lwc-components.md).

The [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/) includes examples, documentation, and specification for the base components. In a component’s reference page, to compare the Lightning web component and its Aura counterpart, click **View as Aura Component** or **View as Lightning Web Component**.

**See Also**

- [Base Components: Aura Vs Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-aura-lwc-components.md)
- [Base Components: Migrate `ui` components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.md)
- [Boolean Properties](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-boolean.md)
- [Lightning Aura Components Developer Guide: Working with Lightning Base Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/lightning_overview.htm)
- [Lightning Aura Components Developer Guide: Working with Lightning Base Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/lightning_overview.htm)
