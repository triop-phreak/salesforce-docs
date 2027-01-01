---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82510d323a1d9fb646ccd0e619e738bdd02682f8f9f4144ead8061dabd6b066d
title: Control When a Step Runs with Inline Conditions in Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_control_step_execution_inline_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_control_step_execution_inline_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ab6eec087e383e70e019ee26c137b4f093b4f6fc309aa31a74356f6c2b6f6a2
description: Add conditions directly to a step definition to control whether the step runs or is skipped, without creating an expression set.
products:
  - Manufacturing
release: "264"
---
# Control When a Step Runs with Inline Conditions in Stage Management

Add conditions directly to a step definition to control whether the step runs or is skipped, without creating an expression set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d872e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e66 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d872e66 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

Create a stage definition and set up the stage transition that contains the step. See [Set Up Stage Transitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&release=264.0.0&type=5 "Specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure stage movement from one stage to another. For example, to configure the stage management for customer onboarding, define the stage transition to move from the Application Intake stage to the Risk Screening stage.").

Use inline conditions when a step should run only for certain records. For example, run a manual document review step only when the applicant’s risk score is above a threshold. When the conditions are met, the step runs. When they aren’t met, Stage Management skips the step. A skipped step isn’t a failed step.

Inline conditions are one of two ways to evaluate a step. To use shared logic from the Business Rules Engine instead, see [Use Expression Sets to Control Step Execution](https://help.salesforce.com/s/articleView?id=ind.stage_management_control_step_execution_using_expression_set.htm&release=264.0.0&type=5 "Automate complex decision-making processes by using predefined logic in expression sets to determine whether a step definition must be executed or skipped.").

1. In the Stage Management builder, on the Set Up Stage Transition page, add a step definition or open an existing one.
2. In the Step Definition Details window, in the Step Definition section, enter a name and developer name, and then select the step type.
3. In the Add Criteria and Conditions section, under **Choose how to evaluate this step**, select **Use Inline Condition**.
4. From the **Select Records When** list, select how the conditions combine.
    
    For example, select **All Conditions Are Met (AND)** to run the step only when every condition is met.
5. Search for and select a field, select an operator, and then enter a value.
    
    The conditions are evaluated against the record that the stage definition is for.
6. To add another condition, click **Add Condition**, and then repeat the previous step. To remove a condition, click the delete icon next to it.
7. Click **Add**.
    
    Stage Management evaluates the conditions each time the record reaches the stage that contains the step.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_example.png)

Example

A lender wants to review documents manually only for higher-risk applications. In the Risk Screening stage, add a Manual Task step definition. Select **Use Inline Condition**, and then set the field to Risk Score, the operator to Greater Than, and the value to 70. The task is assigned only to applications with a risk score above 70. For all other applications, Stage Management skips the step.