---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcc22b2ae1be5bfc887dbb4c049951a9aae94aa8dc792144d1b9cecd6bcd94c9
title: Define Conditions for a Fulfillment Step to Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_define_conditions_for_a_fulfillment_step_to_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_define_conditions_for_a_fulfillment_step_to_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d1e5ff04dcf3a15cc4423c4d4016dbf4d455ad27e663d2f37c09b23f2586be5
description: You can prevent a fulfillment step from running until certain conditions are met.
products:
  - Revenue Cloud
release: "264"
---
# Define Conditions for a Fulfillment Step to Run

You can prevent a fulfillment step from running until certain conditions are met.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124917e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124917e63 ">To set conditions for a fulfillment step to run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124917e63 ">
              <p>Fulfillment Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Fulfillment Workspaces**.
2. Locate a step you wish to add execution conditions to. Click ![The Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/icons/dro_down_60.png) and select **Configure Execution Rules**.
3. Click **Create Rule**.
4. Choose whether the rule is based on a Sales transaction item or a fulfillment line item.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note For fulfillment steps, you can evaluate conditions against Fulfillment Line Items. As the fulfillment system has already generated the necessary fulfillment records by this stage, the data is available for the rule to check.
5. Set the conditions.
    
    Define the logic, if you choose Custom Condition Logic Is Met.
6. Select the resources to evaluate.
    
    The resources are either sales transaction or fulfillment line item context tags as defined in the DRO context definition.
7. Save your work.
8. To skip the entire branch of remaining steps rather than just one step, turn on Skip Branch.
    
    When the step's conditions aren't met, DRO skips the step and the branch that depends solely on it. For more information, see [How Skipping a Fulfillment Branch Works](https://help.salesforce.com/s/articleView?id=ind.dro_how_skipping_a_fulfillment_branch_works.htm&release=264.0.0&type=5 "A fulfillment branch contains an initial step and a series of dependent steps that follow it. When you turn on Skip Branch for a step and that step is skipped, the branch that depends on the step is also skipped because the remaining steps no longer apply. For example, if the Get Shipping Address step is skipped, the subsequent steps related to shipping are also skipped.").

- **[How Skipping a Fulfillment Branch Works](https://help.salesforce.com/s/articleView?id=ind.dro_how_skipping_a_fulfillment_branch_works.htm&release=264.0.0&type=5)**  
    A fulfillment branch contains an initial step and a series of dependent steps that follow it. When you turn on Skip Branch for a step and that step is skipped, the branch that depends on the step is also skipped because the remaining steps no longer apply. For example, if the Get Shipping Address step is skipped, the subsequent steps related to shipping are also skipped.