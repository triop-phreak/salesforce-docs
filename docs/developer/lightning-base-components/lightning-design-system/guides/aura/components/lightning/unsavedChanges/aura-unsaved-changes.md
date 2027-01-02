---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 293015be1aea019d19a68fea069eb2af443cd7816b64bdb6f351ef913b52926c
title: Unsaved Changes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/unsavedChanges/aura-unsaved-changes.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-unsaved-changes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d1ea2e416150919179bfbc28a03dbd630dfb7007a3b56b2c4d1c215f09b03e7
products:
  - Salesforce Platform
---
# Unsaved Changes

**`lightning:unsavedChanges`**

A component that can be used to notify the UI containment hierarchy of unsaved changes

**For Use In**

Lightning Experience


**Develop**


This component provides a way to notify the UI containment hierarchy of unsaved changes and to participate in saving or discarding those changes based on the user's decision.

To access the methods, create an instance of the `lightning:unsavedChanges` component inside of your component and assign an aura:id attribute to it.

```html
<lightning:unsavedChanges aura:id="unsaved" />
```

This example demonstrates how to call the setUnsaved changes method when a button is clicked and how to handle the user's decision to save or discard the unsvaed content.

```html
<aura:component implements="flexipage:availableForRecordHome" access="global">
  <lightning:unsavedChanges
    aura:id="unsaved"
    onsave="{!c.handleSave}"
    ondiscard="{!c.handleDiscard}" />
  <lightning:button label="Make Unsaved Changes" onclick="{!c.makeUnsavedChanges}" />
  <lightning:button label="Clear Unsaved Changes" onclick="{!c.clearUnsavedChanges}" />
  <aura:component></aura:component
></aura:component>
```

The buttons invoke the makeUnsavedChanges and clearUnsavedChanges client-side controller methods. If the user takes some action that would lose unsaved content such as closing its console tab container then a dialog appears prompting them to save or discard it. The handleSave or handleDiscard method is called based on their selection. These methods are required to call the setUnsavedChanges() method to return control back to the Lightning UI, as demonstrated below.

```javascript

({
     makeUnsavedChanges: function(cmp, evt, helper) {
         var unsaved = cmp.find("unsaved");
         unsaved.setUnsavedChanges(true, { label: 'My component name' });
     },
     clearUnsavedChanges: function(cmp, evt, helper) {
         var unsaved = cmp.find("unsaved");
         unsaved.setUnsavedChanges(false);
     },
     handleSave: function(cmp, evt, helper) {
         ... my custom save logic
         // When the custom save logic has completed the setUnsavedChanges method
         // must be called again to return control to the lightning UI
         var unsaved = cmp.find("unsaved");
         if (something went wrong) {
           // return control to the lightning UI while indicating that the content is still unsaved, preventing it from being dismissed
           unsaved.setUnsavedChanges(true);
         }
         else {
           // return control to the lightning UI while indicating that the content is saved
           unsaved.setUnsavedChanges(false);
         }
     },
     handleDiscard: function(cmp, evt, helper) {
        // similar to the handleSave method, but for discarding changes
     }
})

```

For more information, see the [Console Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/).



**Specifications**



