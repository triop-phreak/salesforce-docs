---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24d2b196bcd32c53ae6a3aa791b5c212827251741274414f7ced7183c40ac1e7
title: isConsoleNavigation() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-isconsolenavigation.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-isconsolenavigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29e3e16467e1e72b03aafd3cd26c9494aa0a029855bcddd8819edc7b707fe635
products:
  - Service Cloud
---

# isConsoleNavigation() for Lightning Experience

Determines whether the app it’s used within uses console navigation. This method isn’t supported for Lightning Web Components (LWC).

To determine if a component is using console navigation with LWC, see [IsConsoleNavigation context wire adapter](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-isconsolenavigation.md).

## Arguments

None.

## Aura Components Sample Code

This component has a button that, when pressed, prints whether the current app is using console navigation.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Is Console Navigation?" onclick="{! c.handleIsConsoleNavigation }" />
</aura:component>

```

Controller code:

```javascript
({
    handleIsConsoleNavigation : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.isConsoleNavigation().then(function(response) {
            console.log(response);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

If the current app uses console navigation, this method returns a promise that resolves to `true` when successful, or `false` otherwise.

