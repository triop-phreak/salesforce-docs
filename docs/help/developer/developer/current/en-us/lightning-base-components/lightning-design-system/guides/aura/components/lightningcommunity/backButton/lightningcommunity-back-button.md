---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae2b363d2f78ce52edbe80724b9a5fdaecf7419da71b1d677863ed258c778a9b
title: Back Button (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightningcommunity/backButton/lightningcommunity-back-button.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightningcommunity-back-button.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 790fa44f708ab65fd61ada5784ad1c15fffc7f5af65163f67aa33ace2d82c9c7
products:
  - Salesforce Platform
---
# Back Button (Beta)

**`lightningcommunity:backButton`**

Icon button to navigate to the previous Experience Builder site page in myCommnunity IOS app.

**For Use In**

Salesforce Mobile App


**Develop**


A `lightningcommunity:backButton` component represents an icon button to navigate to a previous Experience Builder site page in the myCommnunity IOS app.

This component inherits styling from [button icons](https://www.lightningdesignsystem.com/components/button-icons/) in the Lightning Design System.

This example creates a basic back button on Experience Builder site pages (except the site homepage) in the myCommunity iOS app.

```xml
<aura:component implements="forceCommunity:availableForAllPageTypes" access="global" >
    <lightningcommunity:backButton iconName="utility:chevronleft" class="slds-button_icon-x-small" onnavigationcomplete="{!c.handleNavigationComplete}"/>
</aura:component>
```

Client Side Controller:

```javascript
/** Client-Side Controller **/
({
  handleNavigationComplete: function (component, event, helper) {
    var canGoBack = event.getParam("canGoBack");
    // take any other action based on if back navigation is possible or not
  },
});
```

## Usage Considerations

This component is supported in the myCommunity iOS mobile app for Experience Builder sites. The back button is visible on site pages except the site's homepage. The homepage always displays the site's navigation menu. The back button is visible on a page that has a navigation history.



**Specifications**



