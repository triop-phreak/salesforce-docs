---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 460cc41bfae52934f4448f6505d2a4f813c647fc74aca7db9368ff5bb44cf60d
title: Invoke a Decision Table with a Dataset Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_decision_table_run_dataset_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_decision_table_run_dataset_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 482aa0d75ff588fcbedaa06868120bf62a2186d22d27ad69ac0e3295ccc537ab
description: A decision table can evaluate records of an object selected as a dataset link in a decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invoke a Decision Table with a Dataset Link

A decision table can evaluate records of an object selected as a dataset link in a decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d581e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d581e52 ">To create a flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d581e52 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d581e52 ">To invoke a decision table:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d581e52 ">Run Decision Tables</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

Before you invoke a decision table with a dataset link, ensure that the dataset link contains the mapping between the object fields and the decision table’s input fields.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select a flow type.
4. Select a layout.
5. On the Elements tab, drag the **Action** element onto the canvas.
6. Complete these steps in the New Action window, and then click **Done**:
    1. In the Category section, select **Decision Table**.
        
        The Decision Table category is available in the New Action window when at least one active decision table exists in Salesforce.
    2. Search for the decision table that you want to run.
    3. Select the search result that's suffixed with the name of the dataset link that you want to evaluate.
        
        A decision table can be associated with one or more dataset links. The search results are suffixed with the name of the associated dataset links. If you select a decision table with the associated dataset link’s name suffixed, the decision table provides outcomes for the records of the object specified in the dataset link.
    4. Provide a name for the Action element. The API name is autopopulated based on the name you enter.
    5. Specify the records whose field values the decision table must evaluate.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)
        
        Note
        
        - If the decision table contains input fields of the type Picklist (Multi-Select), provide only one value for evaluation in the Picklist (Multi-Select)-type fields. In the records that you specify for evaluation, ensure that only one value is provided in the fields that are mapped to the decision table's Picklist (Multi-Select) fields.
        - If the decision table contains an input field that groups the business rules, include the field in the dataset link.
        
        ![Invoke decision table with dataset link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_action.png)
    6. Click **Done**.
7. Use other elements in the flow to determine how the outcomes that the decision table provides are stored or processed later.
8. Save and activate your flow.
9. If your flow isn’t scheduled, run the flow.

#### See Also

- [Design a Flow to Update Order Discounts (Example)](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_design_flow.htm&release=264.0.0&type=5 "Design a flow that allows the decision table to evaluate all the Order records that don’t have a discount. The flow also updates the evaluated Order records with the discount percentage determined by the decision table.")
- [Add Dataset Links to a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_dataset_link.htm&release=264.0.0&type=5 "A decision table determines outcomes based on field values from different source objects. In a dataset link, you can map the decision table’s input fields with fields of different standard or custom objects.")
- [Decision Table Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/dt_actions_run_decision_table.htm)