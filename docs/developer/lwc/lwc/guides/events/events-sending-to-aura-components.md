---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eae4c881f644343cc57fcee12b637a17614e7cbe1a124558037f7a083d8be23f
title: Send Events to an Enclosing Aura Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/events/events-sending-to-aura-components.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/events-sending-to-aura-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63f08ce47cda5b0a0f4b8d9f5131d4115df161ca20aa128e33f5734921294751
products:
  - Salesforce Platform
---
# Send Events to an Enclosing Aura Component

To communicate from child to parent, dispatch an event. Lightning web components fire DOM events. An enclosing Aura component can listen for these events, just like an enclosing Lightning web component can. The enclosing Aura component can capture the event and handle it. Optionally, the Aura component can fire an Aura event to communicate with other Aura components or with the app container.

**tip:** The [`auraEmbeddedLWC` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/aura/auraEmbeddedLWC) in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo shows how to embed a Lightning web component in a parent Aura component and communicate with events.

The following example illustrates this technique. This Lightning web component fires a custom `filterchange` event in its JavaScript file.

```javascript
// categoryFilter.js
import { LightningElement } from "lwc";

export default class CategoryFilter extends LightningElement {
  handleCheckboxChange() {
    // Get the labels of selected checkboxes
    const filters = Array.from(this.template.querySelectorAll("lightning-input"))
      .filter((element) => element.checked)
      .map((element) => element.label);
    const filterChangeEvent = new CustomEvent("filterchange", {
      detail: { filters },
    });
    // Fire the custom event
    this.dispatchEvent(filterChangeEvent);
  }
}
```


```html
<!-- categoryFilter.html -->
<template>
  <lightning-input
    label="Category 1"
    type="checkbox"
    onchange={handleCheckboxChange}
  ></lightning-input>
  <lightning-input
    label="Category 2"
    type="checkbox"
    onchange={handleCheckboxChange}
  ></lightning-input>
</template>
```

The enclosing Aura component wrapper adds a handler for the custom event. Notice that the event handler, `onfilterchange`, matches the event name with “on” prefixed to it. That is, use `onfilterchange` to handle the event named `filterchange`.

```xml
<!-- auraDomEventListener.cmp -->
<aura:component implements="flexipage:availableForAllPageTypes">
    <aura:attribute name="message" type="String" default="No selection"/>

    <lightning:card title="AuraDomEventListener" iconName="custom:custom30">
        <aura:set attribute="actions">
            <span class="aura">Aura Component</span>
        </aura:set>
        <div class="slds-m-around_medium">
            <lightning:layout>
                <lightning:layoutItem size="4">
                    <!-- This is an LWC component -->
                    <c:categoryFilter onfilterchange="{!c.handleFilterChange}"/>
                </lightning:layoutItem>
                <lightning:layoutItem size="8" class="slds-p-left_medium">
                    {!v.message}
                </lightning:layoutItem>
            </lightning:layout>
        </div>
    </lightning:card>
</aura:component>
```

**note:** You can only specify an `onfilterchange` handler in the first Aura component that the DOM event bubbles to.

The Aura component’s controller receives the event. You can handle the event however you’d like. This component operates on the `filters` array passed in the `details` property of the Lightning web component event. You can optionally fire a new Aura event to communicate with other Aura components.

```javascript
// auraDomEventListenerController.js
({
  handleFilterChange: function (component, event) {
    var filters = event.getParam("filters");
    component.set(
      "v.message",
      filters.length > 0 ? "Your selection: " + filters.join() : "No selection",
    );
  },
});
```

**See Also**

- [Communicate with Events](https://developer.salesforce.com/docs/platform/lwc/events/events.md)
