---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4998120afcdc6252949ec935fdb0bebf22c561d555c8866668ebbf7a5b8bc511
title: Record Changes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/data-service/data-service-handling-record-change.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/data-service-handling-record-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd8f36f12a4264c12ae2056b1053d8c70a12d2b0f675d287cf2bbfc89963dbab
products:
  - Salesforce Platform
---

# Record Changes

To perform more advanced tasks using `force:recordData` when the record changes, handle the `recordUpdated` event. You can handle record loaded, updated, and deleted changes, applying different actions to each change type.

If a component performs logic that’s specific to the record data, it must run that logic again when the record changes. A common example is a business process in which the actions that apply to a record change depending on the record’s values. For example, different actions apply to opportunities at different stages of the sales cycle.

**note:** Lightning Data Service notifies listeners about data changes only if the changed fields are the same as in the listener’s fields or layout.


The example shown here declares that your component handles the `recordUpdated` event. To improve performance, we recommend using the `fields` attribute to query only the fields you need. Use `layoutType` only if you want the administrator, not the component, to control the fields that are provisioned. The component must handle receiving every field that is assigned to the layout for the context user.

```nolang
<force:recordData aura:id="forceRecord"
    recordId="{!v.recordId}" 
    fields="Name,Title,Email"
    targetRecord="{!v._record}"
    targetFields="{!v.simpleRecord}"
    targetError="{!v._error}"
    recordUpdated="{!c.recordUpdated}" />
```

Implement an action handler that handles the change.

```javascript
({
  recordUpdated: function(component, event, helper) {

    var changeType = event.getParams().changeType;

    if (changeType === "ERROR") { /* handle error; do this first! */ }
    else if (changeType === "LOADED") { /* handle record load */ }
    else if (changeType === "REMOVED") { /* handle record removal */ }
    else if (changeType === "CHANGED") { /* handle record change */ }
})
```

When loading a record in edit mode, the record isn’t automatically updated to prevent edits currently in progress from being overwritten. To update the record, use the `reloadRecord` method in the action handler.

```nolang
<force:recordData aura:id="forceRecord"
    recordId="{!v.recordId}" 
    fields="Name,Title,Email"
    targetRecord="{!v._record}"
    targetFields="{!v.simpleRecord}"
    targetError="{!v._error}"
    mode="EDIT"
    recordUpdated="{!c.recordUpdated}" />
```

```javascript
({
  recordUpdated : function(component, event, helper) {

    var changeType = event.getParams().changeType;

    if (changeType === "ERROR") { /* handle error; do this first! */ }
    else if (changeType === "LOADED") { /* handle record load */ }
    else if (changeType === "REMOVED") { /* handle record removal */ }
    else if (changeType === "CHANGED") { 
      /* handle record change; reloadRecord will cause you to lose your current record, including any changes you’ve made */ 
      component.find("forceRecord").reloadRecord();}
    }
})
```

