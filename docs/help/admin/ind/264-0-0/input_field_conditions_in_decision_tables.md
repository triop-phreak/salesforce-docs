---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8168abb36383611ef19fbedff3444eae374721f6ff24a4607e3c97aefeeeab2b
title: Input Field Conditions in Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/input_field_conditions_in_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.input_field_conditions_in_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e21109fab465cf791a91dbce2a85ab6315442f0a020e4c3146eb95bacbce4b39
description: When you create a decision table, select a source object for the decision table. Next, select the fields that you want to use as input and output. Finally, specify the condition logic for the input fields so that the decision table can evaluate input values or records from the object against the logic that you specify.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Input Field Conditions in Decision Tables

When you create a decision table, select a source object for the decision table. Next, select the fields that you want to use as input and output. Finally, specify the condition logic for the input fields so that the decision table can evaluate input values or records from the object against the logic that you specify.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note If you use decision tables as part of Loyalty Management or Rebate Management, see [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US).

To determine when a decision table provides outcomes, select one of these input field conditions.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14956e89">Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14956e92">How it Works</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14956e95">Business Rules (Example)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14956e98">Evaluated Values (Example)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14956e101">Output (Example)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e89 ">All conditions are met (AND)</td>

            <td data-label="How it Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e92 ">The decision table evaluates the business rules against the values provided. If the
              evaluated values match the corresponding input fields, the decision table provides the
              output field values of the matched business rules as the outcomes.</td>

            <td data-label="Business Rules (Example)" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d14956e95 ">
              <p>Three business rules contain three input fields and one output
                field.</p>
              <div>
                <p>Rule 1:</p>
                <ul>
                  <li>Input 1: Order Quantity &lt; 50</li>
                  <li>Input 2: Product Name = Running Shoes</li>
                  <li>Input 3: Product Category = Shoes</li>
                  <li>Output: Discount = 5%</li>
                </ul>
              </div>
              <div>
                <p>Rule 2:</p>
                <ul>
                  <li>Input 1: Order Quantity &gt;=50</li>
                  <li>Input 2: Product Name = Running Shoes</li>
                  <li>Input 3: Product Category = Shoes</li>
                  <li>Output: Discount = 10%</li>
                </ul>
              </div>
              <div>
                <p>Rule 3:</p>
                <ul>
                  <li>Input 1: Order Quantity &gt;=40 </li>
                  <li>Input 2: Product Name = Athletic Shorts</li>
                  <li>Input 3: Product Category = Accessories</li>
                  <li>Output: Discount = 7%</li>
                </ul>
              </div>
            </td>

            <td data-label="Evaluated Values (Example)" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d14956e98 ">
              <p>The decision table provides outcomes for each of the three
                rules.</p>
              <div>
                <p>Order 1:</p>
                <ul>
                  <li>Order Quantity: 60</li>
                  <li>Product Name: Running Shoes</li>
                  <li>Product Category: Shoes</li>
                </ul>
              </div>
              <div>
                <p>Order 2:</p>
                <ul>
                  <li>Order Quantity: 70</li>
                  <li>Product Name: Football Shoes</li>
                  <li>Product Category: Shoes</li>
                </ul>
              </div>
              <div>
                <p>Order 3:</p>
                <ul>
                  <li>Order Quantity: 20</li>
                  <li>Product Name: Athletic Shorts</li>
                  <li>Product Category: Accessories</li>
                </ul>
              </div>
            </td>

            <td data-label="Output (Example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e101 ">
              <ul>
                <li>Order 1: 10%</li>

                <li>Order 2: No output</li>

                <li>Order 3: No output</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e89 ">Any condition is met (OR)</td>

            <td data-label="How it Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e92 ">The decision table evaluates the business rules against the values provided. If any
              one of the evaluated values matches the corresponding input field, the decision table
              provides the output field values of the matched business rules as the outcomes.</td>

            <td data-label="Output (Example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e101 ">
              <ul>
                <li>Order 1: 5%, 10%, 7%</li>

                <li>Order 2: 5%, 10%, 7%</li>

                <li>Order 3: 5%, 7%</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e89 ">Custom logic</td>

            <td data-label="How it Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e92 ">
              <p>The decision table evaluates the business rules against the values provided.
                Based on the custom logic, if the values match, the decision table provides the
                output field values of the matched business rules as the outcomes.</p>
              <p style="margin-bottom:0;">You can use a
                field’s sequence number only once in a custom logic. For example, the custom logic
                <code>(1 AND 2) OR (1 AND 3)</code> is invalid. Instead, you can define the
                logic as <code>1 AND (2 OR 3)</code>.
              </p>
            </td>

            <td data-label="Output (Example)" class="slds-cell-wrap" style="vertical-align:top;" headers="d14956e101 ">
              <p>Logic: (1 AND 2) OR 3</p>
              <ul>
                <li>Order 1: 10%,</li>

                <li>Order 2: No output</li>

                <li>Order 3: 7%</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note For custom logic, you must specify values for all input fields in the logic.