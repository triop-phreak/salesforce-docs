---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea66b0482b1fc402e4612d7dad82611a6a6d2296d58b94c343e1d84e9dba9dfb
title: addToBrowserTitleQueue() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-addtobrowsertitlequeue.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-addtobrowsertitlequeue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf371177d76d92be94b9303601835bd5098041cd4cd23f23aa8bef218e943125
products:
  - Service Cloud
---

# addToBrowserTitleQueue() for Lightning Experience

Adds a string to a list of titles that rotate in the browser title bar every three seconds.This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

**note:** Accurate browser tab titles help improve accessibility. Screen readers announce page titles when a page is first loaded, and don’t announce dynamic updates to the title. Use the root node of the document, like `document.title`, to announce the updated browser tab title instead.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`title`|string|The browser tab title to add.|

## Aura Components Sample Code

This component has a button that, when pressed, adds a string to a list of titles that rotate in the browser title bar every three seconds.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Add to Browser Title Queue" onclick="{! c.handleAddToBrowserTitleQueue }" />
</aura:component>

```

Controller code:

```javascript
({
    handleAddToBrowserTitleQueue : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.addToBrowserTitleQueue({
            title: "New Browser Title"
        })
        .then(function(result){
            console.log(result);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.

