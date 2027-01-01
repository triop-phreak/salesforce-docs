---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d5ca7c3c5dc27c24c2c8d54cb0d4d580e4d53ef8151f2ea0aa3c28fd8bbc12b
title: Create a Standard Decision Matrix Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_standard_decision_matrix_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_standard_decision_matrix_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6dd9390263652718d15b5ec7d8ceb1a80443fc5320595c90fe1c65da536829b
description: If a decision matrix has only a few rows of data, creating the matrix manually is easier. When you create a decision matrix, the matrix's first version is created by default.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Standard Decision Matrix Manually

If a decision matrix has only a few rows of data, creating the matrix manually is easier. When you create a decision matrix, the matrix's first version is created by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20053e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20053e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20053e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20053e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20053e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

Create a decision matrix named StudentDiscountEligibility. This matrix determines the eligibility of students to receive a discount on fees based on a combination of their age and Grade Point Average (GPA).

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Matrix** | **Next**.
5. For name, enter StudentDiscountEligibility, and for Type, select **Standard**.
6. Save your changes.
7. On the Related tab on the decision matrix record page, click version 1 of the matrix.
8. On the Matrix tab, click **Add Column**, and then create three columns with these settings.
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | StudentAge | Input | Number Range |
    | GPA | Input | Number Range |
    | Qualified | Output | Boolean |
9. Click **Done**.
10. To create a row, click **Add Row**.
11. To add row data, click a table cell, click ![Pencil icon, which on clicking allows adding cell data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/pencil_edit_icon.png) in the cell, and then enter the value
    
    Add these rows and values.
    
      
    | StudentAge | GPA | Qualified |
    | --- | --- | --- |
    | 15 | 2 | Not checked |
    | 15 | 3 | Not checked |
    | 16 | 2 | Not checked |
    | 16 | 3 | Checked |
    | 25 | 2 | Not checked |
    | 25 | 3 | Not checked |
12. Save your changes.
13. Activate your decision matrix version:
    
    Expression sets can call only active matrix versions.
    
    1. From the actions menu for the decision matrix version, select **Edit** | **Enabled**.
    2. Save your work.

The final decision matrix looks like this.

![Visual representation of the GoodStudentDiscountEligibility decision matrix on the canvas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/studentDiscountEligibility_dm.png)