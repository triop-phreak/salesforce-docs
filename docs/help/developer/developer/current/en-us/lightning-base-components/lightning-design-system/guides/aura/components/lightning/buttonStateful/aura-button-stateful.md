---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36d63de48b3505cbab0db97ecdc420a3a6c82809545ab2786f62325608375b1e
title: Button Stateful
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/buttonStateful/aura-button-stateful.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-stateful.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59575c98e28e7b8f8a2eff4355f9379364f4f5a7f6fec6c15d75a9adb7903bc9
products:
  - Salesforce Platform
---

# Button Stateful

**`lightning:buttonStateful`**

A button that toggles between states.

For Aura components only. For LWC development, use [`lightning-button-stateful`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-stateful.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:buttonStateful` component represents a button that toggles between states, similar to a like button on social media. Stateful buttons can show a different label and icon based on their states.

Use the `variant` and `class` attributes to apply additional styling.

The Lightning Design System utility icon category provides nearly 200 utility icons that can be used in `lightning:button` along with a text label. Although the Lightning Design System provides several categories of icons, only the utility category can be used with this component.

Visit [https://lightningdesignsystem.com/icons/#utility](https://lightningdesignsystem.com/icons/#utility) to view the utility icons.

This component implements styling from [stateful buttons](https://v1.lightningdesignsystem.com/components/buttons/#flavor-stateful) in the Lightning Design System.

To handle the state change when the button is clicked, use the `onclick` event handler. This example enables you to toggle the button between states, displaying the "Follow" label by default, and replacing it with "Following" when the button is selected. Selecting the button toggles the state to true, and deselecting it toggles the state to false. When the state is true, the button displays "Unfollow" when you mouse over it or when it receives focus.

```html
<aura:component>
  <aura:attribute name="buttonstate" type="Boolean" default="false" />
  <lightning:buttonStateful
    labelWhenOff="Follow"
    labelWhenOn="Following"
    labelWhenHover="Unfollow"
    iconNameWhenOff="utility:add"
    iconNameWhenOn="utility:check"
    iconNameWhenHover="utility:close"
    state="{! v.buttonstate }"
    onclick="{! c.handleClick }"
  />
</aura:component>
```

The client-side controller toggles the state via the `buttonstate` attribute.

```javascript
({
  handleClick: function (cmp, event, helper) {
    var buttonstate = cmp.get("v.buttonstate");
    cmp.set("v.buttonstate", !buttonstate);
  },
});
```

## Accessibility

This component uses `aria-live="polite"`, which means the button label is read after the current user task or content.

To inform screen readers that a button is disabled, set the `disabled` attribute to true.



**Specifications**



