---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62cddcf3f3a2adefef7a0335fa23a4a1fd83c218c0542e2dc2de5e74afba5e4c
title: Reference an Expression Set or Decision Table in an Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/reference_expression_set_or_decision_table_in_agent_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.reference_expression_set_or_decision_table_in_agent_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbd67dee95054069e43ac6ba1da24c79e8acfb594281928490c546804b71aa63
description: After you activate an expression set or decision table, create an agent action that references it, then map its variables to the agent action's inputs and outputs.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Reference an Expression Set or Decision Table in an Agent Action

After you activate an expression set or decision table, create an agent action that references it, then map its variables to the agent action's inputs and outputs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td><td class="slds-cell-wrap" style="vertical-align:top;">Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td><td class="slds-cell-wrap" style="vertical-align:top;">Enterprise, Performance, Unlimited, and Developer Editions. Required add-on licenses vary by agent type.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13137e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13137e67 ">To create a custom agent action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13137e67 ">Manage AI Agents AND the required permissions for your agent type</td>

          </tr>
        </tbody>
      </table>

Before you begin, activate the expression set or decision table as an agent action.

1. From Setup, find and select **Agentforce Assets**. To scope the action to a single agent instead of the asset library, create the action from within the agent in Agentforce Builder instead.
2. Click the **Actions** tab.
3. Click **New Agent Action**.
4. From the **Reference Action Type** dropdown, select either **Expression Sets** or **Decision Tables**.
5. From the **Reference Action** dropdown, select the expression set or decision table that you want to use. This list includes only active expression sets or decision tables.
6. Give the agent action a label and API name, and enter a description.
7. Enter the loading text for the action, and descriptions for the inputs and outputs.
8. For each input, specify whether it's required and whether the agent should collect it from the user.
9. For each output, specify whether to include it in the agent's context and whether to show it in the conversation.
10. Finish creating the action.

The agent action calls the active version of the expression set or decision table at runtime and returns its output values to the agent.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important You can’t deactivate an expression set or decision table that is used as an agent action. First delete the agent action, and then deactivate the expression set or decision table.

#### See Also

- [Create an Agent Action](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_create_agent_action.htm&type=5&language=en_US)