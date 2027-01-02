---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 319866e55de8358fc865d81e8663c77086c900b09810eef2e579a8284aef7993
title: Edit Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/editRecord/force-edit-record.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-edit-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cf6bb670078ac9bba847d20c002b99d2daa94e2707a0d67a51539d7bd28172c
products:
  - Salesforce Platform
---
# Edit Record

**`force:editRecord`**

Displays the record edit screen for a given record.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


This event opens a page to edit the record specified by `recordId`.

To display the record edit page for an object, set the object name on the `recordId` attribute and fire the event. This example displays the record edit page for a contact that’s specified by `recordId`.

This example displays the record create panel for contacts.

```javascript
editRecord : function(component, event, helper) {
    var editRecordEvent = $A.get("e.force:editRecord");
    editRecordEvent.setParams({
         "recordId": component.get("v.contact.Id")
   });
    editRecordEvent.fire();
}
```

This event is handled by the `one.app` container. It’s supported in Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites.



**Specifications**

## Attributes

| Name       | Description                       | Type   | Default | Required                                     |
| ---------- | --------------------------------- | ------ | ------- | -------------------------------------------- |
| `recordId` | The ID of the record to be edited | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


