---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cff71dd7f45912c78144bc608239aabdfbd4460a85631da3d78b19d63762d04
title: Create a Decision Table to Determine Order Discount Percentage (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_decision_table_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_decision_table_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f923e18c4697ff0e425018aead1fae55d4b378e349516506c6216f43962a422b
description: After you create the custom object that contains the business rules, you can create the decision table. In this example, you use a decision table to determine order discount percentages.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Decision Table to Determine Order Discount Percentage (Example)

After you create the custom object that contains the business rules, you can create the decision table. In this example, you use a decision table to determine order discount percentages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1833e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1833e60 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1833e60 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

The decision table determines product discount percentages based on the rules defined in the Product Discount Rules custom object. The decision table populates the discount percentage for products in the Product standard object’s Discount field.

1. From Setup, in the Quick Find box, enter Decision Tables, and then select **Decision Tables**.
2. Click **New**.
3. Provide these details, and then click **Next**.
    
     
    | Field | Value |
    | --- | --- |
    | Name | Decide Discount Percentage for Orders |
    | API Name | Decide\_Discount\_Percentage\_for\_Orders |
    | Source Object | Order Discount Rule |
    
    ![First window while creating a Decision Table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/decision_table_definition.png)
4. Select the input fields, the output field, and then click **Next**.
    
      
    | Field Name | Use | Operator |
    | --- | --- | --- |
    | Discount | Output | \- |
    | Maximum Quantity | Input | Less or Equal |
    | Minimum Quantity | Input | Greater or Equal |
    | Product Name | Input | Equals |
    
    ![Second window while creating a Decision Table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/decision_table_columns.png)
5. Click **Next**.
6. Specify these details.
    
     
    | Field | Value |
    | --- | --- |
    | Input Field Condition | Custom Logic |
    | Custom Logic | (1 AND 2) OR 3 |
    
    ![Custom logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/example_logic.png)
7. Save your work.

Next, set up a dataset link that determines which records the decision table processes and provides outcomes for.

#### See Also

- [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_create.htm&release=264.0.0&type=5 "Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or the custom metadata type for the decision table to read. Select one or more output fields that contain the values that are used to calculate outcomes.")