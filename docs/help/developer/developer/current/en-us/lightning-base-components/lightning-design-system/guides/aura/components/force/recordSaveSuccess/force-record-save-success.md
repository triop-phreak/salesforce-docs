---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e33cc148628971e0fb426a2aab08e81b8b2e5fe6e41585a4290991878ddb89b
title: Record Save Success
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/recordSaveSuccess/force-record-save-success.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-save-success.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b444d4e10bb829203636ec0d255cf55367b98c730dc8b2e01fa4fb0fd5401cd
products:
  - Salesforce Platform
---
# Record Save Success

**`force:recordSaveSuccess`**

Indicates that the record has been successfully saved.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


This event is handled by the `force:recordEdit` component. This example shows a `force:recordEdit` component, which takes in user input to update a record specified by the `recordId` attribute. The button fires the `force:recordSave` event.

```xml
<aura:attribute name="recordId" type="String" default="003R00000000000000"/>
<aura:attribute name="saveState" type="String" default="UNSAVED" />
<aura:handler name="onSaveSuccess" event="force:recordSaveSuccess" action="{!c.handleSaveSuccess}"/>

<force:recordEdit aura:id="edit" recordId="{!v.recordId}" />
<lightning:button label="Save" onclick="{!c.save}"/>
Record save status: {!v.saveState}
```

This client-side controller fires the event to save the record and handle it accordingly.

```javascript
({
  save: function (cmp, event) {
    // Save the record
    cmp.find("edit").get("e.recordSave").fire();
  },

  handleSaveSuccess: function (cmp, event) {
    // Display the save status
    cmp.set("v.saveState", "SAVED");
  },
});
```

We recommend using `lightning:inputField` for a record edit layout that uses Lightning Data Service and Lightning Design System, and provides error handling out-of-the-box.

This event is handled by the `one.app` container. It’s supported in Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites.



**Specifications**


![No specifications to show](https://developer.salesforce.com/media/no-specs.png)



