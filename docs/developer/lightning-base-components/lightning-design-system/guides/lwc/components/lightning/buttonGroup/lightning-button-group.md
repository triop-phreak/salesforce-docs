---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 014d8c2576a1bd71a37bb7a23f48e6b7b5a91bad92550d758f52eaa0e75710aa
title: Button Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/buttonGroup/lightning-button-group.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7ec95b66410d25f9e5edaf72c5dd088f64cc91e7f648be1f8b329b6f3a9cd1e
products:
  - Salesforce Platform
---

# Button Group

**`lightning-button-group`**

Represents a group of buttons.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning-button-group` component represents a set of buttons that appear together to create a navigational bar. The body of the component can contain one or more of these components:

- [`lightning-button`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button.html)
- [`lightning-button-icon`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-icon.html)
- [`lightning-button-icon-stateful`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-icon-stateful.html)
- [`lightning-button-menu`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html)
- [`lightning-button-stateful`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-stateful.html)

To create navigational tabs, use [`lightning-tabset`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tabset.html) instead of `lightning-button-group`.

When you use `lightning-button-menu`, set `variant="border-filled"` on the button menu for a white button background. Otherwise, the `lightning-button-menu` background is transparent by default.

To create buttons, use the `lightning-button` component as shown in this example.


```html
<template>
    <lightning-button-group>
        <lightning-button label="Alpha"></lightning-button>
        <lightning-button label="Beta"></lightning-button>
        <lightning-button label="Gamma"></lightning-button>
    </lightning-button-group>
</template>
```


Handle clicks by using the `onclick` handler.


```html
<lightning-button-group>
    <lightning-button label="Edit" onclick={handleClick}></lightning-button>
    <lightning-button label="View" onclick={handleClick}></lightning-button>
</lightning-button-group>
```


In your JavaScript code, use the `event.target` property to retrieve the label of the clicked button.

```javascript
import { LightningElement } from "lwc";

export default class DemoApp extends LightningElement {
  handleClick(event) {
    const buttonLabel = event.target.label;
    //  Handle clicks
  }
}
```

To handle navigation within Lightning Experience and the Salesforce app, use the [`lightning-navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-navigation.html) component.

## Design

`lightning-button-group` implements the button groups blueprint in the Salesforce Lightning Design System (SLDS). The button groups adapt to SLDS 1 or SLDS 2 styling based on the org's theme or the container app that you use.

|                | SLDS 1                                                                                                                                | SLDS 2                                                                                                          |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------- |
| **Design**     | [Button Groups](https://v1.lightningdesignsystem.com/components/button-groups/)                                                       | [Button Groups](https://www.lightningdesignsystem.com/components/button-groups/)                                |
| **For Use In** | Lightning Experience, Experience Builder sites, Salesforce mobile app, Lightning Out (Beta), Standalone Lightning app, Mobile Offline | [Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5) |

## Component Styling

To apply additional styling, use SLDS [utility classes](https://v1.lightningdesignsystem.com/utilities/alignment) with the `class` attribute.

You can customize the `lightning-button-*` base components you use within `lightning-button-group` by using SLDS styling hooks. For more information, see the corresponding base component documentation.

## See Also

[lightning-navigation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-navigation.html)

[Navigate to Pages](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate)



**Specifications**



