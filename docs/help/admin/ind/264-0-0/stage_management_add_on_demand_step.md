---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a389db19331689ce2ac7793021d4752337887ef831de3d893ef50b644a042020
title: Add an On-Demand Step Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_add_on_demand_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_add_on_demand_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7d772965d78227943a69d2a92c47e622f5441e9492b1e7889bfa957b07d3f6d
description: Mark a step definition as eligible for on-demand execution so users can run the associated task outside the planned stage transition. Define the name, step type, and the criteria that determine when the step is available.
products:
  - Manufacturing
release: "264"
---
# Add an On-Demand Step Definition

Mark a step definition as eligible for on-demand execution so users can run the associated task outside the planned stage transition. Define the name, step type, and the criteria that determine when the step is available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2703e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2703e66 ">To mark a step definition as eligible for on-demand execution and manage
              on-demand reasons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2703e66 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

In Object Manager, add picklist values to the Adhoc Entry Reason field on the Stage Transition Entry object so users can select a reason in the Record Stage Overview component. Create a stage definition and add stage transitions before you add an on-demand step. See [Create a Stage Definition](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_stage_definition.htm&release=264.0.0&type=5 "Stage definitions specify the object and field used to configure Stage Management. ‌Stage definitions form the foundation for Stage Management configurations. Create stage definitions for different record types by using templates.") and [Set Up Stage Transitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&release=264.0.0&type=5 "Specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure stage movement from one stage to another. For example, to configure the stage management for customer onboarding, define the stage transition to move from the Application Intake stage to the Risk Screening stage.").

Most business processes are planned in advance. Some scenarios, such as a regulatory deadline, a customer request, or an error correction, fall outside that planned flow. An on-demand step definition is a step that you mark as eligible so users can run its task immediately for the record’s current stage. After you add the step, users with the Stage Management On-demand User permission can run the eligible tasks.

1. From Setup, find and then select **Stage Definitions**.
2. Open the stage definition that you want to update, and then click **Set Up Stage**.
3. Click **Add On-Demand Step**.
4. Enter a name and an API name, and then select a step type.
    
    Step types match the types that you use for planned step definitions, such as Autolaunched Flow, Integration Definition - Auto, Manual Task, Screen Flow, Integration Definition - Manual, Milestone, and Omniscript. See [Add Step Definitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_define_stage_transition_rules.htm&release=264.0.0&type=5 "Use stage transition rules to add user access control and to define a transition plan for each stage and stage transition. Select the type of permissions to specify the users who can perform the stage transition. Add the criteria and conditions to run the step definitions.").
5. In **Add Criteria and Conditions**, specify when the step is eligible for on-demand execution.
    - **Use Expression Set**: Select an expression set that determines whether the step is available. Create the expression set with the Fulfillment Condition usage type, and include the isExecuteStep Boolean variable as a local variable. See [Use Expression Sets to Control Step Execution](https://help.salesforce.com/s/articleView?id=ind.stage_management_control_step_execution_using_expression_set.htm&release=264.0.0&type=5 "Automate complex decision-making processes by using predefined logic in expression sets to determine whether a step definition must be executed or skipped.").
    - **Use Inline Condition**: Define conditions in the builder that must be met before users can run the step on demand.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_example.png)

Example

A lending admin adds an on-demand step that runs a document verification integration. The admin names the step Verify Identity Documents, selects Integration Definition - Auto as the step type, and uses an inline condition so the step is available only when the application form is in the Risk Screening stage. A user can then run the verification immediately when a regulator requests updated identity checks.

Define the reasons that users select when they run an on-demand task, such as Regulatory Requirement, Customer Request, or Error Correction. Then assign the Stage Management On-demand User permission to users who run those tasks. See [Run Tasks On Demand](https://help.salesforce.com/s/articleView?id=ind.stage_management_run_on_demand_tasks.htm&release=264.0.0&type=5 "Select eligible tasks for a record’s current stage, log a reason and comments, and run the tasks immediately. Use this path when a planned stage transition doesn’t cover a regulatory deadline, customer request, or error correction.").