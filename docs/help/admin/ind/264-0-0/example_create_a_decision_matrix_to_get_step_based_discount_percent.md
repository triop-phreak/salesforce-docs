---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11bf38644951deed8e7b300c04c50776ed1cfd0d6619876b8304795089064fa1
title: "Example: Create a Decision Matrix to Get Step-Based Discount Percent"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/example_create_a_decision_matrix_to_get_step_based_discount_percent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.example_create_a_decision_matrix_to_get_step_based_discount_percent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d42c07b3d35e3c864ce515ff3503bc98f85c48b081d33328c34b9d175401d2f0
description: Create a decision matrix and configure its version with an input column for number of steps, and an output column with the corresponding discount percent based on a number range of steps.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Example: Create a Decision Matrix to Get Step-Based Discount Percent

Create a decision matrix and configure its version with an input column for number of steps, and an output column with the corresponding discount percent based on a number range of steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31652e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31652e38 ">To create decision matrices and activate matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31652e38 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

Create a decision matrix named StepBasedDiscount. This matrix uses step count as input, and returns the matching discount percent.

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. From the app navigation menu, select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Matrix** | **Next**.
5. For name, enter StepBasedDiscount, and for Type, select **Standard**.
6. Save your changes.
7. On the Related tab on the decision matrix record page, select **StepBasedDiscount V1**.
8. On the Matrix tab, click **Add Column**, and then create two columns with these settings.
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | Steps | Input | Number Range |
    | Discount | Output | Percent |
9. Click **Done**.
10. To create a row, click **Add Row**.
11. To add row data, click a table cell, click ![Pencil icon, which on clicking allows adding cell data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/pencil_edit_icon.png) in the cell, and then enter the value.
    
    Add these rows and values.
    
     
    | Steps | Discount Percent |
    | --- | --- |
    | 35000 | 0 |
    | 35,001 | 5 |
    | 50,001 | 10 |
    | 70,001 | 15 |
    | 100,000 | 25 |
    
    The Steps column in this matrix version represents number ranges. The values in the column define these ranges: Below 35000, 35,001–50,000, 50,001–70,000, 70,001–99,999, and 1000,000 or above.
12. Save your changes.
13. Activate the decision matrix version.
    
    Expression sets can call only active matrix versions.