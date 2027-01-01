---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94ffeefa164d462ff505eeb44282bd4c4c417d44fdd464b754c3a687196ca994
title: Use Expression Sets to Control Step Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_control_step_execution_using_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_control_step_execution_using_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2a3e056e09376649ac907e310eb4a34104b53e3748f83d0aa2c10f99f795df5
description: Automate complex decision-making processes by using predefined logic in expression sets to determine whether a step definition must be executed or skipped.
products:
  - Manufacturing
release: "264"
---
# Use Expression Sets to Control Step Execution

Automate complex decision-making processes by using predefined logic in expression sets to determine whether a step definition must be executed or skipped.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2877e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2877e67 ">To configure stage management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2877e67 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2877e67 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2877e67 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2877e67 ">To use expression sets in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2877e67 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

[Create an expression set](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set.htm&type=5&language=en_US) by using the Fulfillment Condition usage type. Make sure that you include the isExecuteStep Boolean variable when you create the expression set.

Create a context definition, define the relationships by adding the maps, and apply context tags for the context nodes before creating the expression set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_important.png)

Important Create the isExecuteStep as a local variable, creating the variable from context service isn't supported.

1. In the Stage Management builder, on the Set Up Stage Transition page, [add a step definition](https://help.salesforce.com/s/articleView?id=ind.stage_management_define_stage_transition_rules.htm&language=en_US).
2. Enter the details of the step such as the name and developer name, and then select the step type.
3. In the Add Criteria and Conditons section, select the expression set created earlier.
4. Click **Add**.