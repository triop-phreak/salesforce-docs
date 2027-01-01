---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47449239f30209b8903683bb50769bda4f909867b78cb76c265bce83c404f1e0
title: Design a Flow to Update Order Discounts (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_decision_table_design_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_decision_table_design_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e896d0413c2f7186cb35beab47b9de7abe5dd11454103c74f050bc786cb18e15
description: Design a flow that allows the decision table to evaluate all the Order records that don’t have a discount. The flow also updates the evaluated Order records with the discount percentage determined by the decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Design a Flow to Update Order Discounts (Example)

Design a flow that allows the decision table to evaluate all the Order records that don’t have a discount. The flow also updates the evaluated Order records with the discount percentage determined by the decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2075e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2075e60 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2075e60 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2075e60 ">To invoke a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2075e60 ">Run Decision Tables</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

Let’s say your company adds new Product records every week, so you schedule the flow to ensure that a discount percentage is added weekly for the new products.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Scheduled-Triggered Flow** as the flow type.
4. From Start, click **Set Schedule**, and then select the timing.
    
    - Start Date: **May 16, 2021**
    - Set Time: **12:00 AM**
    - Frequency: **Weekly**
    
    Then click **Done**. This setting ensures that the flow runs every week.
5. Drag the Get Records element to the canvas, and then select these attributes.
    
    - Name: Get Order Records
    - Object: **Order**
    - Filter Product Records:
        - Condition Requirements: **All Conditions Are Met (AND)**
        - Field: **Discount**
        - Operator: **Is Null**
        - Value: **True**
    - How Many Records to Store: **All records**
    - Then click **Done**.
    
    ![Get Records element in flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_get_records.png)
6. Drag the Loop element onto the canvas, and then select these attributes.
    
    - Name: Loop All Order Records
    - Collection Variable: {!Get\_Order\_Records}
    - Direction: **First item to last item**
    - Click **Done**.
    
    ![Loop element in a flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_loop.png)
7. Drag the Get Records element onto the canvas, and then select these attributes.
    
    - Name: Get Order Product Records
    - Object: **Order Product**
    - Filter Product Records:
        - Condition Requirements: **All Conditions Are Met (AND)**
        - Field: **OrderId**
        - Operator: **Equals**
        - Value: {!Loop\_All\_Order\_Records.Id}
    - How Many Records to Store: **Only the first record**
    - Then click **Done**.
    
    ![Get Records element in flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_get_records_product_orders.png)
8. Drag the Get Records element onto the canvas, and then select these attributes.
    
    - Name: Get Product Records
    - Object: **Product**
    - Filter Product Records:
        - Condition Requirements: **All Conditions Are Met (AND)**
        - Field: **Id**
        - Operator: **Equals**
        - Value: {!Get\_Order\_Product\_Records.Product2Id}
    - How Many Records to Store: **Only the first record**
    - Then click **Done**.
    
    ![Get Records element in flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_get_records_product.png)
9. Drag the Action element onto the canvas, and then select these attributes.
    1. Select **Decision Table** as Category.
    2. Search and select the **Decide Discount Percentage for Orders - Evaluate Order and Product Field Values** decision table action.
        
        Select the decision table action that allows the decision table to provide outcomes for the values of the fields specified in the dataset link.
    3. Enter the name Evaluate Order Records.
    4. In the Order field, enter {!Loop\_All\_Order\_Records}.
    5. In the Product field, enter {!Get\_Product\_Records}.
        
        ![Data Processing Engine custom action in a flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_action.png)
    6. Click **Done**.
10. Drag the Update Records element onto the canvas, and then select these attributes.
    
    - Name: Update Order Records
    - How to Find Records to Update and Set Their Values: **Specify conditions to identify records, and set fields individually**
    - Object: **Order**
    - Filter Product Records:
        - Condition Requirements: **All Conditions Are Met (AND)**
        - Field: Id
        - Operator: **Equals**
        - Value: {!Loop\_All\_Order\_Records.Id}
    - Set Field Values for the Product Records:
        - Field:**Discount\_\_c**
        - Value: {!Evaluate\_Order\_Records.singleOutcome.Discount\_\_c}
    
    ![Update Records action in a flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_update_records.png)
11. Click **Done**.
12. Connect all the elements: **Get Order Records** | **Loop All Order Records** | **Get Order Product Records** | **Get Product Records** | **Evaluate Order Records** | **Update Order Records** | **Loop All Order Records**.
    
    ![Complete flow diagram.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/flow_example_connector.png)
13. Save your work, and then complete these fields.
    
    - Flow Name: Provide Discount Percentage for Order
    - Flow API Name: Provide\_Discount\_Percentage\_for\_Order
14. Activate the flow.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_example.png)

Example Here are the discount percentages that the decision table provides for Order records.

![Example of a decision table output being populated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/example_output.png)

#### See Also

- [Invoke a Decision Table Without Dataset Link](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_run.htm&release=264.0.0&type=5 "You can provide specific values that a decision table can use to provide outcomes. You can define separate sets of values for each input field of a decision table.")
- [Invoke a Decision Table with a Dataset Link](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_run_dataset_link.htm&release=264.0.0&type=5 "A decision table can evaluate records of an object selected as a dataset link in a decision table.")