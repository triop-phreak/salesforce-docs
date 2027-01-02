---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 009300b65ed738e06b9df2e7e6a59efe2a768870dd83130a3c3ad6e7c73132a4
title: CRM Analytics Aura Events - Asset Loaded Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sdk/guides/bi-sdk-web-example-assetloaded.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example-assetloaded.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb7c5425b5a69437df203135890458072ad39bd2f86b8dc3317f1c8bb36ff4a9
products:
  - CRM Analytics
---

# CRM Analytics Aura Events - Asset Loaded Event

React to the CRM Analytics asset rendering completion event.

## Example - Reacting to Dashboard Rendering Completion with the Asset Loaded Event

For this example, the CRM Analytics asset used is a dashboard. The dashboard component generates a Lightning event when it has fully loaded and rendered its state (widgets, steps, and queries). This event is sent: on the initial load of a dashboard, when a user resets to dashboard to the initial view, and when the user selects a dashboard view. The payload for this completion event is the asset type and asset id. This example shows how to receive the payload and display the results.

This event works with embedded dashboard components. Embed your CRM Analytics dashboard in a Lightning page (see the [Embed CRM Analytics Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm) help topic for more information). Be sure to save and activate your page.

Using the Developer Console, create an Aura component named assetLoaded. Copy the following markup into the component.

```nolang
<aura:component
     implements="force:appHostable,flexipage:availableForAllPageTypes,
     flexipage:availableForRecordHome,force:hasRecordId"
     access="global" >
  <aura:attribute name="dashboardStatus" type="String" access="GLOBAL"
      default="Loading dashboard..."/>
  <aura:attribute name="assetType" type="String" default=""/>
  <aura:attribute name="assetId" type="String" default=""/>

  <aura:handler event="wave:assetLoaded" action="{!c.handleAssetLoaded}"/>

  <div class="container">
    <div class="slds-form-element">
      <label class="slds-form_element__label" for="filter">Dashboard Status:</label>
      <ui:inputText value="{!v.dashboardStatus}" />
    </div>
    <div class="slds-form-element">
      <label class="slds-form_element__label" for="assetType">Loaded Asset Type:</label>
      <ui:inputText value="{!v.assetType}" />
    </div>
    <div class="slds-form-element">
      <label class="slds-form_element__label" for="assetId">Loaded Asset Id:</label>
      <ui:inputText value="{!v.assetId}" />
    </div>
  </div>
</aura:component>

```

Add a Controller (assetLoaded.js) to the bundle and copy the following JavaScript into it:

```nolang
({
  handleAssetLoaded: function(component, event, helper){
    component.set("v.dashboardStatus", "Dashboard is loaded");
    component.set("v.assetType", event.getParam("type"));
    component.set("v.assetId", event.getParam("id"));
  }
})
```

This example listens for any asset to be loaded and then displays the type and id of the asset. For greater functionality, combine this code with the `wave:selectionChanged` event example code to build a component that listens for asset loaded events and informs the user of the dashboard status so the user knows when to safely make updates to the dashboard.

You can now use your custom component to interact with a CRM Analytics dashboard component. In the Lightning App Builder, add your custom component to the Lightning Page with your embedded dashboard. That's it. Save and view the page to see the `wave:assetLoaded` event in action.

## Resources

For more information about Aura events and other Lightning development features, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm).
