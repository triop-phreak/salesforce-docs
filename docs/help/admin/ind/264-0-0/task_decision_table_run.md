---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bec013bf1cd78f88fcb8f6cbb7f9251c00aceab6f9b94bf8f49f3c9b09bd5bd6
title: Invoke a Decision Table Without Dataset Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_decision_table_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_decision_table_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c59643e82409a898ed5c6b2f5f65efc71c7648ae0105dcd26ada70917d088b0
description: You can provide specific values that a decision table can use to provide outcomes. You can define separate sets of values for each input field of a decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invoke a Decision Table Without Dataset Link

You can provide specific values that a decision table can use to provide outcomes. You can define separate sets of values for each input field of a decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1478e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1478e60 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1478e60 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1478e60 ">To invoke a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1478e60 ">Run Decision Tables</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select a flow type.
4. Select a layout.
5. From the Elements tab, drag the **Action** element onto the canvas.
6. Complete these steps in the New Action window, and then click **Done**:
    1. In the Category section, select **Decision Table**.
        
        The Decision Table category is available in the New Action window when at least one active decision table exists in Salesforce.
    2. Search for the decision table that you want to run.
    3. Select the search result that is suffixed with the default.
        
        Decision tables can be associated with one or more dataset links. To run a decision table without a dataset link, select the search result that's suffixed with default. The other search results are suffixed with the name of the dataset links. If you select a decision table with an associated dataset link's name suffixed, the decision table provides outcomes for the records of the object specified in the dataset link.
    4. Provide a name for the Action element. The API name is autopopulated based on the name you enter.
    5. Include the input fields to provide values for.
        
        If the decision table contains an input field to group the business rules, include that input field.
        
        ![Invoke a decision table without a dataset link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/decision_table_invoke.png)
    6. Provide values to be evaluated by each decision table input field that you include.
        
        If an input field is of the type Picklist (Multi-Select), provide only one value for evaluation. You can't provide multiple values by using semicolons as value separators.
    7. Click **Done**.
7. Use other elements in the flow to decide how the outcomes provided by the decision table are stored or processed later.
8. Save and activate your flow.
9. If your flow isn't scheduled, run the flow.

#### See Also

- [Design a Flow to Update Order Discounts (Example)](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_design_flow.htm&release=264.0.0&type=5 "Design a flow that allows the decision table to evaluate all the Order records that don’t have a discount. The flow also updates the evaluated Order records with the discount percentage determined by the decision table.")
- [Decision Table Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/dt_actions_run_decision_table.htm)