---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b056e39df7f2a7234d68b1d4b32a6b073c16b664383b81637940343b9ae6cd54
title: Create a Decision Table to Evaluate Product Qualifications for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_qualification_rules_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ed3ad11f61420077e10bb7d7fb1d3024c183c69d143e795bef048b0899fee4d
description: Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.
products:
  - Financial Services
release: "264"
---
# Create a Decision Table to Evaluate Product Qualifications for Digital Origination for Lending

Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44394e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44394e72 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44394e72 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44394e72 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44394e72 ">
              <p>Product Catalog Management Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rule Engine Designer permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44394e72 ">To run qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44394e72 ">Product Catalog Management Viewer permission set</td>

          </tr>
        </tbody>
      </table>

Before getting started, learn more about [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

In this example, create a decision table that evaluates whether an applicant meets the minimum annual income requirement for the personal loan product.

1. From the App Launcher, find and select **Business Rules Engine**.
2. From the navigation bar, select **Lookup Tables**.
3. Click **New**.
4. Click **Decision Table**, and then click **Next**.
5. In the New Decision Table screen, enter these field values:
    
     
    | Field | Value |
    | --- | --- |
    | Name | ProductQualificationDT |
    | API Name | ProductQualificationDT |
    | Source Object | Product Qualification (iProduct qualification object or a custom object) |
    | Usage Type | Product Qualification |
6. Click **Next**.
7. Configure the decision tables columns. For each column in the table, select the column type and the operator.
    
    Column types indicate whether the column is optional input, required input, or output column. If you don’t want to use a column in the decision table, select Don’t Use.
8. Click **Next**.
9. Configure the column logic.
    1. Group the decision table rows by up to two input fields. You can group rows only by fields that use the Equals operator.
    2. Select the condition logic for the input fields in the table. If you select Custom Logic, specify the logic.
    3. If needed, sort the decision table rows by a table field and select a sort order.
10. Save your decision table.
11. To use the decision table in expression sets or flows, activate the table.

#### See Also

- [_Salesforce Help_: Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&type=5&language=en_US)