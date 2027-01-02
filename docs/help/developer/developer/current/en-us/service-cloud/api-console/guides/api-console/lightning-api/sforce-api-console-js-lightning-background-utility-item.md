---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8716a6cfe196c9c7ee97bbdcb52ed88be920cd2de820f90c5602931a3569a8a6
title: Using Background Utility Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-js-lightning-background-utility-item.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-lightning-background-utility-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 016b21dffb619c13a0613fa5f4f11706699885c15f036cc6c7c36145b250093f
products:
  - Service Cloud
---

# Using Background Utility Items

Implement the `lightning:backgroundUtilityItem` interface to create a component that fires and responds to events without rendering in the utility bar.

**note:** Lightning Web Components (LWC) doesn’t currently support working with background utility items.

This component implements `lightning:backgroundUtilityItem` and listens for `lightning:tabCreated` events when the app loads. The component prevents more than 5 tabs from opening.

```html
<aura:component implements="lightning:backgroundUtilityItem">
    <aura:attribute name="limit" default="5" type="Integer" />
    <aura:handler event="lightning:tabCreated" action="{!c.onTabCreated}" />
    <lightning:workspaceAPI aura:id="workspace" />
</aura:component>

```

When a tab is created, the event handler calls `onTabCreated` in the component’s controller and checks how many tabs are open. If the number of tabs is more than 5, the leftmost tab automatically closes.

```javascript
({
    onTabCreated: function(cmp) {
        var workspace = cmp.find("workspace");
        var limit = cmp.get("v.limit");
        workspace.getAllTabInfo().then(function (tabInfo) {
            if (tabInfo.length > limit) {
                workspace.closeTab({
                    tabId: tabInfo[0].tabId
                });
            }
        });
    }
})
```

Background utility items are added to an app the same way normal utility items are, but they don’t appear in the utility bar. The ![Icon representing hidden status](https://developer.salesforce.com/media/api-console/hideIcon.png) icon appears next to background utility items on the utility item list. If you have only background utility items in your utility bar, the utility bar doesn’t appear in your app. You need at least one non-background utility item in your utility bar for it to appear.

**See Also**  


-   [*Salesforce Help*: Add a Utility Bar to Lightning Apps](https://help.salesforce.com/articleView?id=apps_lightning_utilities.htm)

