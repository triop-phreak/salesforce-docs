---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0119d7154c57e46f3dd6e5e045725faa7439e1960d37c7726b8a334a96690df0
title: Create a Decision Table for Payment Plan Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_create_decision_table_for_payment_plan_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_create_decision_table_for_payment_plan_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72a60e2125ca51eb7f2ac8cf4d7305bff41fefd48d7c62df32a6d22b31d7751
description: Create a decision table by using the predefined template. The decision table helps you to map payment plan types according to your customer's financial account types and debt situation. Create a CSV file with the financial account type to payment plan type mapping details. Add this CSV file to the decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Decision Table for Payment Plan Mapping

Create a decision table by using the predefined template. The decision table helps you to map payment plan types according to your customer's financial account types and debt situation. Create a CSV file with the financial account type to payment plan type mapping details. Add this CSV file to the decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3119e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e68 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e68 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e68 ">To run decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e68 ">
              <p>Rule Engine Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

Here’s an example table that shows the mapping between financial account types and payment plan types. Create a CSV file based on your business requirements to detail this mapping. Then, create a decision table and add the CSV data to it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3119e119">
              <p style="margin-bottom:0;">Financial Account Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3119e125">
              <p style="margin-bottom:0;">Payment Plan Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Financial Account Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e119 ">Home Loan</td>

            <td data-label="Payment Plan Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e125 ">Monthly Payment Plan : 6-months schedule</td>

          </tr>
          <tr class="">
            <td data-label="Financial Account Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e119 ">Home Loan</td>

            <td data-label="Payment Plan Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e125 ">Monthly Payment Plan : 12-months schedule</td>

          </tr>
          <tr class="">
            <td data-label="Financial Account Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e119 ">Mortgage Account</td>

            <td data-label="Payment Plan Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e125 ">Bi-weekly Payment Plan: 6 months</td>

          </tr>
          <tr class="">
            <td data-label="Financial Account Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e119 ">Mortgage Account</td>

            <td data-label="Payment Plan Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e125 ">Monthly Payment Plan: 18 months</td>

          </tr>
          <tr class="">
            <td data-label="Financial Account Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e119 ">Credit Card</td>

            <td data-label="Payment Plan Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e125 ">One-time lump sum payment</td>

          </tr>
          <tr class="">
            <td data-label="Financial Account Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e119 ">Credit Card</td>

            <td data-label="Payment Plan Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3119e125 ">Monthly Payment Plan: 3 months</td>

          </tr>
        </tbody>
      </table>

1. Create a [decision table by using the MapPaymentPlans template](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&language=en_US).
    
    When you create a decision table, specify these values.
    
    - Select Decision Table as the lookup table type.
    - Specify FAPaymentPlanMapping as the decision table name. If you plan to change this name, make sure to update the name in the prebuilt expression set template that references this decision table.
    - Select application usage type as Default.
    - Select decision table type as Advanced.
    - Select the MapPaymentPlans template.
2. [Add the CSV file](https://help.salesforce.com/s/articleView?id=ind.bre_upload_csv_dt.htm&language=en_US) to the decision table that you created earlier.
    
    Make sure that the CSV file has an input column that is named as FinancialAccountType, and the output column that is named as PaymentPlans.
3. [Activate the decision table](https://help.salesforce.com/s/articleView?id=ind.activate_decision_table.htm&language=en_US).