---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8fe21ad984b96f0da1b812e06ee8bb5dd28633a049f0f7e6db5315090a518a9
title: Modify a Standard Decision Matrix by Using a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modify_decision_matrix_using_csv_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modify_decision_matrix_using_csv_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac4a849954dd94d688f7f4c8add9208d8315c687e1e5d77361710bd86b3e899b
description: Use a CSV file to update the data in decision matrices to save the time and effort of manually updating the data, especially if you're dealing with sizable data. When you use a CSV file to update an existing matrix version, only row data is updated.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Modify a Standard Decision Matrix by Using a CSV File

Use a CSV file to update the data in decision matrices to save the time and effort of manually updating the data, especially if you're dealing with sizable data. When you use a CSV file to update an existing matrix version, only row data is updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5351e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5351e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5351e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5351e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5351e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Select a decision matrix.
4. On the Related tab of the matrix, select the version for which you want to modify the data.
5. Click **Upload CSV File** | **Upload Files**.
6. Select the CSV file from your computer.
7. Select an option:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d5351e158-option" id="d5351e162"><strong class="uicontrol">Overwrite Duplicate Rows</strong></th><td style="vertical-align:top;" headers="d5351e158-desc d5351e162">If the CSV file rows and the matrix version rows have the same input values but different output values, this option updates the matrix version with the output values and new rows from the CSV file.</td></tr><tr class=""><th style="vertical-align:top;" headers="d5351e158-option" id="d5351e174"><strong class="uicontrol">Import New Data</strong></th><td style="vertical-align:top;" headers="d5351e158-desc d5351e174">Ignores rows with duplicate input values and uploads only the new rows from the CSV file.</td></tr></tbody></table>
8. Click **Upload** | **Done**.
9. To see the data rows, refresh the browser.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note If the number of rows exceeds 1,000, only the first 1,000 rows are shown. Any data errors appear in the affected cells.