---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2505345f28ae78f293489226236c19f334081745b3cb0521400dc2377c2ae051
title: Specify the Fields That the Sales Agent Can Update Autonomously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_mgmt_custom_autonomous_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_custom_autonomous_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6993a0961a8e5358c64caf399570985a080bc80eb2cd7694a821513f8521ddd
description: Specify the individual fields that the Sales agent can update on the seller’s behalf by modifying the Process Field Update Suggestions flow. Give your agent the ability to update certain fields on its own while it continues to generate suggestions for other fields.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Specify the Fields That the Sales Agent Can Update Autonomously

Specify the individual fields that the Sales agent can update on the seller’s behalf by modifying the Process Field Update Suggestions flow. Give your agent the ability to update certain fields on its own while it continues to generate suggestions for other fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9913e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9913e74 ">To edit prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9913e74 ">
              <p>Prompt Template Manager Permission Set</p>
              <p>AND</p>
              <p>Manage Prompt Template</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Execute Prompt Template</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9913e74 ">To map prompt templates to Opportunity fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9913e74 ">Edit access on the Opportunity object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9913e74 ">To create, edit, and manage flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9913e74 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that the field that you want to use has a Field Generation prompt template and that it’s part of the collection of opportunity fields to generate suggestions for. See [Get Field Update Suggestions for Other Opportunity Fields](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_custom_fields.htm&language=en_US).

1. If the Update Fields Autonomously setting in the Pipeline Management section of the Agentforce for Sales Go setup page is turned on, turn it off.
    
    If you don’t turn off Update Fields Autonomously, your agent updates all fields that it generates suggestions for, not just the ones you specify.
2. From Setup, in the Quick Find box, search for Flows. In the Process Automation section, click **Flows**.
3. Select the active Process Field Update Suggestions flow and deactivate it.
4. Create a collection variable to contain the fields that you want the agent to update autonomously.
    1. Click **New Resource**.
    2. For the resource type, select **Variable**.
    3. Enter an API name for the variable. For example, FieldsForCustomAutonomousUpdates.
    4. For the data type, select **Text**.
    5. Select **Allow multiple values (collection)** and **Available for input**.
    6. Click **Done**.
5. Add an assignment element to specify the fields to include in the collection variable.
    
    Complete these steps for each field that you want the agent to update autonomously.
    
    1. Click **Add Assignment**.
    2. For the variable, select the collection variable that you created.
    3. For the operator, select **Add**, and enter the field’s API name.
6. Edit the Get or Execute Field Update Suggestion action element.
    
    For the Field API Names for Custom Autonomous updates parameter, select the collection variable that you created.
7. To make sure that you get the results that you want, [test the flow](https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_concepts_testing.htm). Then, when you’re ready, save and activate it.