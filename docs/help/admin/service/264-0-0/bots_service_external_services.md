---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde884bb709b6f244919de3da214b1315f0ac81f3b303c8048386c334783ae9e
title: Add an External Service Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_external_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_external_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d87f97dff263c981f8da7fd107ac3a0d49537292dddef354867654503685f1ac
description: Add an action from a registered external service in Bot Builder to allow your bot to send and receive data between Salesforce and external API providers. Deliver personalized customer experiences without writing a single line of code.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Add an External Service Action

Add an action from a registered external service in Bot Builder to allow your bot to send and receive data between Salesforce and external API providers. Deliver personalized customer experiences without writing a single line of code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108002e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108002e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108002e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that the external service you want to integrate with your dialog is registered in your Salesforce org. If not, register the external service. To register an external service, you must have the Customize Application user permission.

1. From the Dialog Component Library, drag the **External Service** Action step onto the canvas.
2. In the Step Properties panel, select the name of the external service associated with your desired action, and then select the action.
    
    ![Specify the external service and action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_external_service_action_details.png)
3. Specify input and output variables.
    
    These variables are supported:
    
    - Text
    - Number
    - Boolean
    - Object
    - Date
    - DateTime
    - Currency
    - Id
    - A single-level list (in other words, a collection of variables of the same type, such as a list of text values)
    
    Bot Builder doesn’t support map inputs or nested lists (in other words, lists of lists).
    
    ![Specify input and output variables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_external_service_input_output.png)
4. Save the dialog.

When an external service action is used in a bot dialog, you can’t edit the settings for the associated service or delete the service from your Salesforce org—even when a bot is inactive. To edit or delete an external service, confirm that it’s not included in any bot dialogs. If you try to edit or delete a service that’s used in a bot dialog, you receive an error message and your changes aren’t saved.

#### See Also

- [What’s a Variable?](https://help.salesforce.com/s/articleView?id=service.bots_service_whats_a_variable.htm&release=264.0.0&type=5 "A variable is a container that stores a specific piece of data collected from the customer or output from Salesforce. Since variables are containers of information, they can be used within dialog actions as both inputs and outputs and can be inserted as part of the text in messages.")
- [_Trailhead_: External Services](https://help.salesforce.com/s/articleView?id=platform.external_services.htm&type=5&language=en_US)