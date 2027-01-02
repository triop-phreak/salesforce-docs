---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85b9ed75277bacb839cead7a3092d79ff0ba2ed396360b4361f95ba782501d07
title: Record Save
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/recordSave/force-record-save.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-save.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23ccd76401d4af7040b6d77c911cd20909c11e21f31b8a7ae8b72edd43538431
products:
  - Salesforce Platform
---
# Record Save

**`force:recordSave`**

Saves the record for [the `force:recordEdit` component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-edit.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


This event is handled by the [`force:recordEdit` component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-edit.html). This example shows a `force:recordEdit` component, which takes in user input to update a record specified by the `recordId` attribute. The button fires the `force:recordSave` event.

```xml
<force:recordEdit aura:id="edit" recordId="003R00000000000000"/>
<lightning:button label="Save" onclick="{!c.save}"/>
```

This client-side controller fires the event to save the record.

```javascript
save : function(component, event, helper) {
      component.find("edit").get("e.recordSave").fire();
      }
```

We recommend using `lightning:inputField` for a record edit layout that uses Lightning Data Service and Lightning Design System, and provides error handling out-of-the-box.

This event is handled by the `one.app` container. It’s supported in Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites.



**Specifications**


![No specifications to show](https://developer.salesforce.com/media/no-specs.png)



