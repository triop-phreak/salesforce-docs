---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8c34dddc68a23b2df1a2e7fcd0c443f35de5b6753f9a6a9c6434208eaddd633
title: Refresh Decision Tables in Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_refresh_decision_table_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_refresh_decision_table_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ebbb46f167ad6a53ff695573f88d938ebfd14e0d79b0ffdfc9893c58f9d931e
description: You can use a Flow action to refresh a decision table asynchronously based on a schedule or when required. You can also use a flow to update multiple decision tables.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Refresh Decision Tables in Flows

You can use a Flow action to refresh a decision table asynchronously based on a schedule or when required. You can also use a flow to update multiple decision tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3760e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3760e60 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3760e60 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select a flow type.
4. Select a layout.
5. Drag the Action element onto the canvas.
6. Select **Refresh Decision Table**.
7. Define the action.
8. In the DecisionTableApiName field, enter the API name of the decision table that you want to refresh.
    
    ![Refresh Decision Table action in Flows.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/decision_table_refresh.png)
9. Click **Done**.
10. Save and activate the flow.