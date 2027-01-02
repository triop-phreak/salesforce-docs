---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cc739079c4f64004c40bf646e3110213b1127bf9033014e607d2ed8a91803c4
title: removeFromBrowserTitleQueue() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-removefrombrowsertitlequeue.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-removefrombrowsertitlequeue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5da398e5de62fd5a4dd160467141be5c19f3cd0269e9a0eba5bde4e0a6f46750
products:
  - Service Cloud
---

# removeFromBrowserTitleQueue() for Lightning Experience

Removes a string from a list of titles that rotate in the browser title bar every three seconds. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

**note:** Accurate browser tab titles help improve accessibility. Screen readers announce page titles when a page is first loaded, and don’t announce dynamic updates to the title. Use the root node of the document, like `document.title`, to announce the updated browser tab title instead.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`title`|string|The browser tab title to remove.|

## Sample Code

This component has a button that, when pressed, removes a string from a list of titles that rotate in the browser title bar every three seconds.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Remove from Browser Title Queue" onclick="{! c.handleRemoveFromBrowserTitleQueue }" />
</aura:component>

```

Controller code:

```javascript
({
    handleremoveFromBrowserTitleQueue : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.removeFromBrowserTitleQueue({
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

This method returns a promise that, open success, resolves to `true`.

