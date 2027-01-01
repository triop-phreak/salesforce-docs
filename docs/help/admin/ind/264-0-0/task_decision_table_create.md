---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8abc7e65e869d96ca9c783d0db9453adcc73743979016c66707ab4ea0fc0242b
title: Create a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_decision_table_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_decision_table_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8e22330925712aa8d419cf3cce28e790632d2c219782de4e5426832ad51deb6
description: Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or the custom metadata type for the decision table to read. Select one or more output fields that contain the values that are used to calculate outcomes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Decision Table

Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or the custom metadata type for the decision table to read. Select one or more output fields that contain the values that are used to calculate outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2956e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e60 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e60 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

To determine when a decision table provides outcomes, always select one of these input field conditions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2956e108">Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2956e111">How it Works</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2956e114">Business Rules (Example)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2956e117">Evaluated Values (Example)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2956e120">Output (Example)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e108 ">All conditions are met (AND)</td>

            <td data-label="How it Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e111 ">The decision table evaluates all the business rules against the values provided. If
              all the evaluated values match the corresponding input fields, the decision table provides
              the output field values of the matched business rules as the outcomes.</td>

            <td data-label="Business Rules (Example)" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2956e114 ">
              <p>Three business rules contain three input fields and one output
                field.</p>
              <p>Rule 1:</p>
              <ul>
                <li>Order Quantity (input 1): Less than 50</li>

                <li>Product Name (input 2): Running Shoes</li>

                <li>Product Category (input 3): Shoes</li>

                <li>Discount (output): 5%</li>

              </ul>
              <p>Rule 2:</p>
              <ul>
                <li>Order Quantity (input 1): 50 or more</li>

                <li>Product Name (input 2): Running Shoes</li>

                <li>Product Category (input 3): Shoes</li>

                <li>Discount (output): 10%</li>

              </ul>
              <p>Rule 3:</p>
              <ul>
                <li>Order Quantity (input 1): 40 or more</li>

                <li>Product Name (input 2): Athletic Shorts</li>

                <li>Product Category (input 3): Accessories</li>

                <li>Discount (output): 7%</li>

              </ul>
              <p style="margin-bottom:0;">The business rules are sorted based on the Discount field and the sort order
                is Ascending with Blank Value Last.</p>
            </td>

            <td data-label="Evaluated Values (Example)" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2956e117 ">
              <p>The decision table provides outcomes for each of the three
                orders.</p>
              <p>Order 1:</p>
              <ul>
                <li>Order Quantity: 60</li>

                <li>Product Name: Running Shoes</li>

                <li>Product Category: Shoes</li>

              </ul>
              <p>Order 2:</p>
              <ul>
                <li>Order Quantity: 70</li>

                <li>Product Name: Football Shoes</li>

                <li>Product Category: Shoes</li>

              </ul>
              <p>Order 3:</p>
              <ul>
                <li>Order Quantity: 20</li>

                <li>Product Name: Athletic Shorts</li>

                <li>Product Category: Accessories</li>

              </ul>
            </td>

            <td data-label="Output (Example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e120 ">
              <ul>
                <li>Order 1: 10%</li>

                <li>Order 2: No output</li>

                <li>Order 3: No output</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e108 ">Any condition is met (OR)</td>

            <td data-label="How it Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e111 ">The decision table evaluates all the business rules against the values provided. If
              any one of the evaluated values matches the corresponding input field, the decision table
              provides the output field values of the matched business rules as the outcomes.</td>

            <td data-label="Output (Example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e120 ">
              <ul>
                <li>Order 1: 5%, 10%, 7%</li>

                <li>Order 2: 5%, 10%, 7%</li>

                <li>Order 3: 5%, 7%</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e108 ">Custom logic</td>

            <td data-label="How it Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e111 ">The decision table evaluates all the business rules against the values provided. Based
              on the custom logic, if the values match, the decision table provides the output field
              values of the matched business rules as the outcomes.</td>

            <td data-label="Output (Example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d2956e120 ">
              <p>Logic: (1 AND 2) OR 3</p>
              <ul>
                <li>Order 1: 10%</li>

                <li>Order 2: No output</li>

                <li>Order 3: 7%</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A decision table can contain up to 10 input columns and 5 output columns, and read up to 100,000 rules. If the object or the custom metadata type contains more than 100,000 rules, the decision table reads only the first 100,000 based on the creation date. To create a decision table:

1. From Setup, in the Quick Find box, enter Decision Tables, and then select **Decision Tables**.
2. Click **New**.
3. Provide these details.
    
     
    | Field | Value |
    | --- | --- |
    | Name | Enter the name of the decision table. The API name is auto-populated based on the name you enter. |
    | Source Object | Select the object that contains the business rules for the decision table to read. |
4. Click **Next**.
5. Select the fields to be used as inputs, and select an operator for each.
    
    The operator allows you to decide how a particular field from the business rule evaluates a record or a user-specified value. For example, for a picklist field that contains the brand names with product discounts, the operator is Equals. The operator allows the decision table to compare the brand names specified in the rules against the value in the record or the user-specified value being evaluated. The outcome is the output field of the rule that contains the brand name that equals the record field or the user input.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)
    
    Note If you select a Picklist (Multi-Select) type input field, the decision table reads up to 512 characters. So the first set of picklist values that total 512 characters are considered. This limit includes semicolons used as value separators. A decision table can also read the first 15 digits in a number field.
6. To group your business rules, select a frequently used input value, and then assign the Equals operator.
7. Select the output fields.
    
    A Picklist (Multi-Select) type field can't be selected as an output field.
8. To sort outcomes, select the sort order for the field based on whose values the outcomes must be sorted.
    
    Outputs can’t be sorted based on picklist and multi-select picklist fields.
9. Select **Don't Use** for fields that you don’t want the decision table to consider.
10. Click **Next**.
11. Select the input fields condition.
12. If you select Custom Logic, specify the logic.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_tip.png)
    
    Tip The Number column indicates the sequence number of the fields. If you have three input fields and want to use a custom logic to ensure that outputs are provided when field 1 and 2 match or when field 3 matches, specify (1 AND 2) OR 3.
13. If you want to group the business rules, select the input fields condition as **All conditions are met (AND)**, and then select a value for Group By.
    
    You can’t group business rules with OR or custom condition types.
14. Save your changes.

- **[Supported Data Types and Operators](https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_data_type_operator.htm&release=264.0.0&type=5)**  
    Decision tables support specific field types as inputs and outputs. A field’s data type determines the operators that are available for it.
- **[Understand How Outcome Sorting Works](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_sort_order.htm&release=264.0.0&type=5)**  
    When creating a decision table, you can specify a sort order for the outcomes based on the values of either an input or an output sort by field. Outcomes are finally sorted based on the value of the sort by field in the outcome’s record and the sort order.

#### See Also

- [Decision Table Key Terms and Workflow](https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_workflow.htm&release=264.0.0&type=5 "Let’s take a quick look at the key terms and the workflow, and at how decision tables provide outcomes.")
- [Create a Decision Table to Determine Order Discount Percentage (Example)](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_example.htm&release=264.0.0&type=5 "After you create the custom object that contains the business rules, you can create the decision table. In this example, you use a decision table to determine order discount percentages.")
- [Invoke a Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_run.htm&release=264.0.0&type=5 "After a decision table is activated, invoke the decision table in a flow to provide outcomes. You can invoke a decision table based either on a schedule or on your company's requirements.")
- [Decision Table Metadata API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/decision_table_metadata_api.htm)
- [Business Rule Grouping](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_group_rules.htm&release=264.0.0&type=5 "Group your business rules with a frequently used input field to reduce the number of rows to process. Grouping splits your business rules into multiple groups and evaluates only the required group.")