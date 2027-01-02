---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94cb4208325d66b40d7f1ce7c79d3d2f76e79145d2688d909ab1c01b57af265f
title: Wave SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/sdk/wave-sdk.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72ef72219d2c92d3ba94ac9edc94d3b584accd88689bac73131763c26f5c1c77
products:
  - Salesforce Platform
---
# Wave SDK

**`wave:sdk`**

Use this component to add access to the Tableau CRM SDK in a Lightning Experience page.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The `wave:sdk` component allows you to invoke a set of Analytics REST API calls as SDK methods inside Lightning components and Visualforce pages. Discover Analytics assets and their details and create, update, and delete Analytics apps from templates.

Reference the `wave:sdk` component in your code:

```xml
<aura:component implements="force:appHostable,force:hasRecordId">
    <wave:sdk aura:id="sdk"/>
</aura:component>

```

To call the SDK, use `sdk.invokeMethod(context, methodName, methodParameters, callback)` and specify your parameters.

This example uses the `wave:sdk` component to get a list of dashboards. Your org must have CRM Analytics enabled and at least
one dashboard created for this example to work live. Click the "List Dashboards" button to trigger the SDK call. The component code can be copied and modified to work in any DE org.

```xml
<aura:component implements="force:appHostable" access="global" description="This is for the wave:sdk auradoc example only">
   <aura:attribute access="global" required="false" name="dashboards" type="Object[]" default=""/>

   <wave:sdk aura:id="sdk"/>

   <lightning:layout>
        <lightning:layoutItem size="12" class="slds-p-around_x-small">
            <lightning:card title="SDK listDashboards Example">
                <lightning:layout verticalAlign="start">
                    <lightning:button onclick="{!c.listDashboards}" label="List Dashboards"/><br />
                    <lightning:layoutItem size="6" class="slds-p-right_x-small">
                        <label><b>List of Dashboards</b></label><br />
                        <aura:iteration items="{!v.dashboards}" var="dashboardItem">
                            <p><b>Id: </b>{!dashboardItem.id}<b> Label: </b>{!dashboardItem.label}<b> Name: </b>{!dashboardItem.name}</p>
                        </aura:iteration>
                    </lightning:layoutItem>
                </lightning:layout>
            </lightning:card>
        </lightning:layoutItem>
   </lightning:layout>

</aura:component>
```

The client-side controller calls the helper function to list the dashboards.

```javascript
({
  listDashboards: function (component, event, helper) {
    helper.listDashboards(component);
  },
});
```

The helper function calls `invokeMethod()` with the method parameters.

```javascript
({
  listDashboards: function (component) {
    var sdk = component.find("sdk");
    var context = { apiVersion: "47" };
    var methodName = "listDashboards";
    var methodParameters = {
      pageSize: 200,
      sort: "Name",
    };
    sdk.invokeMethod(
      context,
      methodName,
      methodParameters,
      $A.getCallback(function (err, data) {
        if (err) {
          console.error("listDashboards Error: ", err);
        } else {
          var dashboards = data.dashboards;
          component.set("v.dashboards", dashboards);
        }
      })
    );
  },
});
```

For more information, see the [Analytics Template SDK](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_template.htm).



**Specifications**



