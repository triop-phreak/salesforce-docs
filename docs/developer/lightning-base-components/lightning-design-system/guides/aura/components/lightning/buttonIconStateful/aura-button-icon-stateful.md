---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b163487f014f685ecd973cc3e24ab863d020bc5cfe85f344e93a150d47ed0bf0
title: Button Icon Stateful
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/buttonIconStateful/aura-button-icon-stateful.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-icon-stateful.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f66cab607dbba60b9c017f80078c34f761cf687bc351733223aa55dd8882d12c
products:
  - Salesforce Platform
---

# Button Icon Stateful

**`lightning:buttonIconStateful`**

An icon-only button that retains state. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-button-icon-stateful`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-icon-stateful.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:buttonIconStateful` component represents an icon-only button element that toggles between two states. For example, you can use this component for capturing a customer's feedback on a blog post (like or dislike). Clicking the button triggers the client-side controller method set for `onclick` and changes the state of the icon using the `selected` attribute.

The Lightning Design System utility icon category offers nearly 200 utility icons that can be used in `lightning:buttonIconStateful`. Although the Lightning Design System provides several categories of icons, only the utility category can be used with this component.

Visit [https://lightningdesignsystem.com/icons/#utility](https://lightningdesignsystem.com/icons/#utility) to view the utility icons.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The latest Lightning Design System resources become available only when the new release is available in your org.

This component implements styling from [button icons](https://v1.lightningdesignsystem.com/components/button-icons/) in the Lightning Design System.

You can use a combination of the `variant`, `size`, and `class` attributes to customize the button and icon styles. To customize styling on the button container, use the `class` attribute.

This example creates a like button that toggles between two states. The like button is selected by default. The button's state is stored in the `selected` attribute.

```html
<aura:component>
  <aura:attribute name="liked" type="Boolean" default="true" />
  <lightning:buttonIconStateful
    iconName="utility:like"
    selected="{!v.liked}"
    alternativeText="Like"
    onclick="{! c.handleToggle }" />
  <aura:component></aura:component
></aura:component>
```

Selecting the dislike button also toggles the state on the like button and deselects it.

```javascript
({
  handleToggle: function (cmp, event) {
    var liked = cmp.get("v.liked");
    cmp.set("v.liked", !liked);
  },
});
```

## Usage Considerations

Icons are not available in Lightning Out, but they are available in Lightning Components for Visualforce and other experiences.



**Specifications**



