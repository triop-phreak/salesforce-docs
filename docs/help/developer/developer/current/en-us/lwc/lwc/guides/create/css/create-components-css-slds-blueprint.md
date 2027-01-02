---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aff4b35040e3c0efb97ee84dfa9989e328456031a8ba4146cb1555059fc7114f
title: Create a Component from an SLDS Blueprint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-slds-blueprint.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds-blueprint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60dec967a3a5ed16cc645d5287a03ebe29898ba13cb931eabaaacffb3ec5076c
products:
  - Salesforce Platform
---
# Create a Component from an SLDS Blueprint

Before you create a component from a blueprint, make sure that there's no other way to meet your use case.

- Examine the list of available base components in the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/).
- Determine if you can customize the styles on a base component with styling hooks to meet your requirements.

If you can’t find a base component for your use case, find the closest SLDS blueprint to help you build your own custom component.

**important:** When you create a component from a blueprint, the blueprint markup becomes part of your component’s code. If SLDS updates the related blueprint, your component code isn’t updated automatically. To match the latest blueprint, you must manually update your component. Salesforce automatically updates the base components when SLDS updates the associated blueprint.

To build a component from an SLDS blueprint, search the [SLDS blueprints catalog](https://v1.lightningdesignsystem.com/components/overview/) to find the closest design for your component. The blueprints are included only on the SLDS 1 site, and they are the same for SLDS 1 and SLDS 2. Only the values of CSS properties are changed in SLDS 2.

On the SLDS 1 site, an SLDS blueprint is implemented as a base component if it has a **Lightning Component** button (1) in the top-right of the page. Each blueprint provides details for its device support (2)—adaptive, responsive, or desktop-only. An adaptive blueprint has markup for non-desktop breakpoints, while a responsive blueprint scales elegantly across screen sizes.

![SLDS blueprint showing the Lightning Component and device support](https://developer.salesforce.com/media/slds_blueprint.png)

Although base components implement SLDS styling, not all base components are supported for mobile screens. The Targets panel in the [base component documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/) lists the containers that support a component.

For example, the [Data Table SLDS blueprint](https://v1.lightningdesignsystem.com/components/data-tables) is adaptive, but the `lightning-datatable` base component is not mobile-ready. Also, consider the adaptive [Tab SLDS blueprint](https://v1.lightningdesignsystem.com/components/tabs/#On-Mobile) where tabs become stacked on mobile screens and act as buttons. The corresponding `lightning-tabset` base component doesn’t support this mobile behavior.

## Start with the Base Variation

Let’s say you want to create a [scoped notification](https://v1.lightningdesignsystem.com/components/scoped-notifications/), and you know there isn’t a corresponding base component for it. Start with the base variation on the SLDS blueprint and build up from there. First, copy and paste the responsive [base variation markup](https://v1.lightningdesignsystem.com/components/scoped-notifications/#Base) into your template.

```html
<template>
  <div
    class="slds-scoped-notification slds-media slds-media_center slds-scoped-notification_light"
    role="status"
  >
    <div class="slds-media__figure">
      <span class="slds-icon_container slds-icon-utility-info" title="information">
        <svg class="slds-icon slds-icon_small slds-icon-text-default" aria-hidden="true">
          <use href="/assets/icons/utility-sprite/svg/symbols.svg#info"></use>
        </svg>
        <span class="slds-assistive-text">information</span>
      </span>
    </div>
    <div class="slds-media__body">
      <p>
        It looks as if duplicates exist for this lead.
        <a href="javascript:void(0);">View Duplicates.</a>
      </p>
    </div>
  </div>
</template>
```

The blueprints are framework-agnostic, so they use standard HTML elements in the markup. If you create a Lightning web component from a blueprint, replace standard HTML elements with Lightning base components wherever possible.

The notification includes an `svg` icon in the `<div class="slds-media__figure">` tag. Replace the icon with the `lightning-icon` base component.

```html
<template>
  <div
    class="slds-scoped-notification slds-media slds-media_center slds-scoped-notification_light"
    role="status"
  >
    <div class="slds-media__figure">
      <lightning-icon
        icon-name="utility:info"
        alternative-text="information"
        size="small"
      ></lightning-icon>
    </div>
    <div class="slds-media__body">
      <p>
        It looks as if duplicates exist for this lead.
        <a href="javascript:void(0);">View Duplicates.</a>
      </p>
    </div>
  </div>
</template>
```

Move the message to the component’s JavaScript file and bind the `message` property to your template.

```html
<template>
  <div
    class="slds-scoped-notification slds-media slds-media_center slds-scoped-notification_light"
    role="status"
  >
    <div class="slds-media__figure">
      <lightning-icon
        icon-name="utility:info"
        alternative-text="information"
        size="small"
      ></lightning-icon>
    </div>
    <div class="slds-media__body">
      <p>{message}</p>
    </div>
  </div>
</template>
```

```javascript
import { LightningElement, api } from "lwc";

export default class ScopedNotification extends LightningElement {
  @api message = "It looks as if duplicates exist ...";
}
```

## Create Styling Themes and Variations

The scoped notification blueprint includes different themes—light and dark—that you want to capture in your component. Use a getter function to return the class names for a chosen theme.

```javascript
import { LightningElement, api } from "lwc";

export default class ScopedNotification extends LightningElement {
  @api message = "Your message here";
  @api theme = "";

  get scopedNotificationClass() {
    let className = "slds-scoped-notification slds-media slds-media_center";
    if (this.theme === "light") {
      className += " slds-scoped-notification_light";
    }
    if (this.theme === "dark") {
      className += " slds-scoped-notification_dark";
    }
    return className;
  }
}
```

The icon style changes if the theme changes. The dark theme uses the inverse variant. Add a getter to return the correct variant.

```javascript
get iconVariant() {
  let iconVariant = null;

  if (this.theme == 'dark') {
    iconVariant = 'inverse';
  }

  return iconVariant;
}
```

Update the markup so it adapts based on the theme you use. Revise this static markup from the blueprint to use the dynamic styling.

```html
<div
  class="slds-scoped-notification
    slds-media
    slds-media_center
    slds-scoped-notification_light"
  role="status"
></div>
```

Bind the class in the template to the `scopedNotificationClass` getter.


```html
<div class={scopedNotificationClass} role="status"></div>
```

Similarly, bind the `lightning-icon` variant attribute to the `iconVariant` getter.


```html
<lightning-icon
  icon-name="utility:info"
  alternative-text="information"
  size="small"
  variant={iconVariant}
></lightning-icon>
```

## Implement Your Component

Your component is ready for action. You can use it in another component or include it on a page in [Lightning App Builder](https://developer.salesforce.com/docs/platform/use/use-app-builder.md).

This example uses the `c-scoped-notification` component in another Lightning web component. The `lightning-layout` example provides a responsive grid layout, and `lightning-tabset` corresponds to the [Tabs SLDS blueprint](https://v1.lightningdesignsystem.com/components/tabs/).

```html
<lightning-card>
  <lightning-layout multiple-rows>
    <lightning-layout-item size="12" small-device-size="9" padding="around-small">
      <lightning-tabset>
        <lightning-tab label="Item one">
          <div class="slds-m-bottom_small">
            <c-scoped-notification message="Hello notification!" theme="light">
            </c-scoped-notification>
          </div>
        </lightning-tab>
        <lightning-tab label="Item two"> Tab 2 content here </lightning-tab>
      </lightning-tabset>
    </lightning-layout-item>
    <lightning-layout-item size="12" small-device-size="3" padding="around-small">
      <p>Sidebar Content Goes Here</p>
    </lightning-layout-item>
  </lightning-layout>
</lightning-card>
```

Because we specify `small-device-size="9"`, the content in the first `lightning-layout-item` takes up 75% of the screen width on a tablet or desktop (480 px or more responsive breakpoint). When viewed on a mobile device, `size="12"` adjusts the content to take up 100% of the screen width. See [Creating Responsive Layouts](https://v1.lightningdesignsystem.com/utilities/grid/#Creating-Responsive-Layouts).
