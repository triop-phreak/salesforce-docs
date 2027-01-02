---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1668f5f30e63c5901c99e7a978764ef96dc10c5ec1009c0abd25890818e89c5
title: CRM Analytics Aura Events - Page Change Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sdk/guides/bi-sdk-web-example-pagechange.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example-pagechange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d19acd50367d6fe51e7055554bd67e5287efa8ccdb04d1495b1cca949090d1ec
products:
  - CRM Analytics
---

# CRM Analytics Aura Events - Page Change Event

This event sends a request to CRM Analytics dashboards to change the displayed page.

## Example - Updating the Displayed Dashboard Page

The _wave:pageChange_ event sends a global request to a listening CRM Analytics dashboard to update the page that is displayed.

This event works with embedded dashboard components. Embed your CRM Analytics dashboard in a Lightning page (see the [Embed CRM Analytics Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm) help topic for more information). Be sure to save and activate your page.

The CRM Analytics Aura events allow CRM Analytics to interact with the UI container. In this example, we create a custom component to interact with the embedded CRM Analytics dashboard, so you need some familiarity with the Developer Console. See the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_create_devconsole.htm) for more information.

Using the Developer Console, create an Aura component and copy the following markup into the component. The markup sets up the handler for the event, input fields for the event parameters, and adds a button for firing the _pageChange_ event.

```nolang
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <aura:attribute name="pageId" type="String" access="GLOBAL" default="page_one"/>
    <aura:attribute name="developerName" type="String" access="GLOBAL" default="XXXXXXXXXXXXXXX"/>
    <aura:registerEvent name="pageChange" type="wave:pageChange"/>

    <div class="container">
        <div class="slds-form-element">
            <label class="slds-form_element__label" for="developerName">Developer Name: </label>
            <lightning:textarea name="developerName" value="{!v.developerName}"/>
        </div>
        <div class="slds-form-element">
            <label class="slds-form_element__label" for="pageId">Page Id: </label>
            <lightning:textarea name="pageId" value="{!v.pageId}"/>
        </div>
        <div class="slds-form-element">
            <lightning:button onclick="{!c.handleSendPageChange}" label="Fire"/>
        </div>
    </div/>
</aura:component>
```

Replace the `XXXXXXXXXXX` with the fully qualified developer name of your dashboard. To find the name, use cURL or Postman to execute the REST API call `/services/data/v47.0/wave/dashboards`. The developer name is required and it must be the fully qualified name - `<namespace>__<devName>`.

Add a controller to the bundle, then copy the following JavaScript into it. This code shows how to fire the _pageChange_ event.

```nolang
({
    handleSendPageChange : function(component, event, helper) {
        var pageId = component.get(’v.pageId’);
        var developerName = component.get(’v.developerName’);

        var evt = $A.get(’e.wave:pageChange’)’
        var params = {
            devName: developerName,
            pageid: pageId
        };
        evt.setParams(params);
        evt.fire();
    }
})
```

That's it. You can use your custom component to interact with a CRM Analytics dashboard. Add your custom component to the Lightning Page with your embedded dashboard. Make sure that the _pageId_ matches that of a _pageId_ in the dashboard you embedded. Change the dashboard pages by clicking the “Fire” button and watch the dashboard update.

## Resources

For more information about Aura events and other Lightning development features, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm).
