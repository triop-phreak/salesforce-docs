---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a8b11080e0773ae550a9003f533ff3d23e35bc9e0eba9d5912dc3177a2a7884
title: Set Up Stage Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_set_up_stage_transitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7c71458f89d46f775e4792b685f058591b47763bf1f2635275376630402c232
description: Specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure stage movement from one stage to another. For example, to configure the stage management for customer onboarding, define the stage transition to move from the Application Intake stage to the Risk Screening stage.
products:
  - Manufacturing
release: "264"
---
# Set Up Stage Transitions

Specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure stage movement from one stage to another. For example, to configure the stage management for customer onboarding, define the stage transition to move from the Application Intake stage to the Risk Screening stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2035e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2035e66 ">To configure stage management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2035e66 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

1. In the stage management console, to add a stage transition for the source stage, click **\+ Add Stage Transition**.
2. In Transition To, select the target stage.
3. Click **Add**.
    
    Add stage transitions for all stages to create a stage transition plan for your business process.