---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a367bd3f87676961dc43154aff0c6bf518dc26244d4f5ddcbbee983d35b3985
title: CRM Analytics Aura Events - Update Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sdk/guides/bi-sdk-web-example1.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10fadc121d73141bee5135668d5d5d9f9a2406b3559df3d94c8798d1c6919f70
products:
  - CRM Analytics
---

# CRM Analytics Aura Events - Update Event

Create a custom component to dynamically set filters in a CRM Analytics dashboard embedded in a Lightning page.

## Example - Setting a Filter with the Update Event

This event works with embedded dashboard components. Embed your CRM Analytics dashboard in a Lightning page (see the [Embed CRM Analytics Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm) help topic for more information). Be sure to save and activate your page.

The CRM Analytics Aura events allow CRM Analytics to interact with the UI container. In this example, we create a custom component to interact with the embedded CRM Analytics dashboard, so you need some familiarity with the Developer Console. See the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_create_devconsole.htm) for more information.

In the Developer Console, create an Aura Component named filterTest, and copy the following into the component markup definition (`filterTest.cmp`):

```nolang
<aura:component implements="force:appHostable,
                            flexipage:availableForAllPageTypes,
                            flexipage:availableForRecordHome,
                            force:hasRecordId,
                            forceCommunity:availableForAllPageTypes,
                            force:lightningQuickAction"
                            access="global" >
  <aura:attribute name="filter" type="String" access="GLOBAL"/>
  <aura:attribute name="developerName" type="String" access="GLOBAL" default="XXXXXXXXXXX"/>
  <aura:handler name="init" value="{!this}" action="{!c.doInit}"/>
  <aura:registerEvent name="update" type="wave:update"/>
  <div class="container">
    <ui:inputText value="{!v.filter}" label="Filter: " size="200"></ui:inputText>
    <ui:button press="{!c.handleSendFilter}" label="Fire"/>
  </div>
</aura:component>
```

Replace the `XXXXXXXXXXX` with the fully qualified developer name of your dashboard. To find the name, use uCRL or Postman to execute the API call `/services/data/v47.0/wave/dashboards`. The developer name is required and it must be the fully qualified name - `<namespace>__<devName>`.

For most filters, you need the fully qualified name of the dataset the dashboard is using. To find the name, log in to [Workbench](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart_using_workbench.htm), click **Utilities** | **REST Explorer**. In the text box, type `/services/data/v47.0/wave/datasets` and then click **Execute**.

Add a controller (`filterTestController.js`) to the bundle, then copy the following JavaScript into it. This example JavaScript shows how to construct the payload for the update event—in this case, setting StageName to Closed Won for the dataset used by the dashboard. Replace these names with valid names from your dashboard and dataset, for the filter you wish to set. For more information about creating the filter, see [Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/articleView?id=bi_embed_filters.htm).

```nolang
({
  doInit: function(component, event, helper) {
    component.set('v.filter', '{"datasets" : "<namespace>__<datasetName>": [{"fields": ["StageName"], "selection": ["Closed Won"]}]}}');
  },
  handleSendFilter: function(component, event, helper) {
    var filter = component.get('v.filter');
    var developerName = component.get('v.developerName');
    var evt = $A.get('e.wave:update');
    evt.setParams({
      value: filter,
      devName: developerName,
      type: "dashboard"
    });
    evt.fire();
  }
})
```

Add a Style (`filterTest.css`) to the bundle and copy the following CSS into it.

```nolang
.THIS.container {
  border: 1px solid #A0A0A0;
  padding: 5px;
  width: 100%;
  margin: 5px auto;
  background: white;
}

.THIS .uiInputText {
  display: inline-block;
  margin-right: 5px;
}
```

Finally, add a design (`filterTest.design`) to the bundle and copy the following into it.

```nolang
<design:component label="Filter Test">
  <design:attribute name="filter" label="Filter" description="The initial filter"/>
  <design:attribute name="developerName"
     label="Dashboard Name"
     description="The CRM Analytics Dashboard to send the filter to"/>
</design:component>
```

That's it. You can use your custom component to interact with CRM Analytics. Add your custom component to the Lightning Page with your embedded dashboard. Make sure that the developer name in the filter matches that of the dataset in the dashboard you embedded. Applying your filter by clicking the “Fire” button causes the dashboard to be updated.

## Resources

For more information about Aura events and other Lightning development features, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm).
