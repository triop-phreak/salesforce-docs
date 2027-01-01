---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45d4af6254ae64c6e82dd574ad9c6e5011146e0f7d2ca07666c90c6fef9885cb
title: Create the Screen Flow for the Command Center for Service Custom Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_custom_action_create_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_custom_action_create_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eea00e34a3a5ae36966db14accd07a57724982257b90a56e341d186869d1f16c
description: To define the action behavior and design the screen that appears when a supervisor clicks the action button, create a screen flow in Flow Builder. For example, you can create a screen that lets a supervisor send an email to service reps.
products:
  - Service Cloud
release: "264"
---
# Create the Screen Flow for the Command Center for Service Custom Action

To define the action behavior and design the screen that appears when a supervisor clicks the action button, create a screen flow in Flow Builder. For example, you can create a screen that lets a supervisor send an email to service reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191983e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e55 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191983e55 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Click **New Flow**.
3. Click **Screen Flow** | **Create**.
4. To accept the selected service reps, queues, or work items as input to the screen flow, add a Variable resource. For the variable, set the API name to ids, set the data type to Text, select the “Allow multiple values (collection)” option, and select the “Available for Input” option.
    
    This variable stores the service reps, queues, or work items that a supervisor selects in Command Center for Service to perform the action on.
    
    ![The resource attributes include the type, API name, description, data type, and options for allowing multiple values and availability inside or outside the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/voice_screenflow_variable_supervisor_action.png)
5. To build the page that appears when the supervisor clicks the action button in Command Center for Service, add a Screen element.
6. Define the action behavior using flow elements. For example, to iterate over the multiple input IDs that are passed from the variable, add a Loop element.
    
    ![The screen flow loops through an action for each ID from the input variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/voice_screenflow_supervisor_action.png)
7. Save and name the screen flow.
    
    The screen flow label appears as the action button name in Command Center for Service. For example, enter “Send Email” as the screen flow label.
8. To make the screen flow available for use in an action, click **Activate**.

#### See Also

- [_Trailhead_: Add Screens to Your Flow](https://trailhead.salesforce.com/content/learn/modules/flow-builder/flow-builder-screens)
- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US)