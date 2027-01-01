---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a3f18dfe7601fede82f2efba22690cf3a146d8de08dfe5c8b547e84d985db85
title: Create a Dataset Link to Map Order Fields (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_decision_table_dataset_link_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_decision_table_dataset_link_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d6fbe319459c1d141e4f99e970e44c259b1bcfb9a9ddfec38430e145cf1b9fb
description: In this example, a decision table is already created to determine the discount percentage for orders. Next, create a dataset link to map the Order and Product object fields with the decision table input fields. The mapping informs the decision table of the Order and Product field values that must be evaluated to decide the discounts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Dataset Link to Map Order Fields (Example)

In this example, a decision table is already created to determine the discount percentage for orders. Next, create a dataset link to map the Order and Product object fields with the decision table input fields. The mapping informs the decision table of the Order and Product field values that must be evaluated to decide the discounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d915e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d915e60 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d915e60 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

The admin selects the object fields whose values are to be evaluated by the decision table.

1. Open the **Decide Discount Percentage for Orders** decision table.
2. On the Dataset Links card, click **New**.
3. Name the dataset link as Evaluate Order and Product Field Values and complete these fields.
    
      
    | Decision Table Field | Source Object | Source Object Field |
    | --- | --- | --- |
    | Maximum Quantity | Order | Order Quantity |
    | Minimum Quantity | Order | Order Quantity |
    | Product Name | Product | Product Name |
    
    ![Dataset link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/example_dsl.png)
4. Save your work.

Design a flow that invokes the decision table and provides discount percentages for products. The flow also updates the Product records with the discount percentage.

#### See Also

- [Add Dataset Links to a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_dataset_link.htm&release=264.0.0&type=5 "A decision table determines outcomes based on field values from different source objects. In a dataset link, you can map the decision table’s input fields with fields of different standard or custom objects.")