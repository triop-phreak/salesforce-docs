---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ec01a9963eb7d894c49bd5beaa309355cbe0fc2779b1a4d49fdfe4a76855c21
title: Create a Version of a Standard Decision Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_new_version_of_an_existing_standard_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_new_version_of_an_existing_standard_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a118aab8e3ef3bcd45010c6ee5b2d79b5497ba06a6a31249a44490231bedc1b
description: Creating a version of an existing decision matrix is quicker than creating a matrix from nothing. You can create a new version from a matrix version that has at least one input and one output columns.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Version of a Standard Decision Matrix

Creating a version of an existing decision matrix is quicker than creating a matrix from nothing. You can create a new version from a matrix version that has at least one input and one output columns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26415e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26415e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26415e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26415e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26415e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Click the link of the decision matrix for which you're creating another version.
4. On the record page of the matrix, on the Related tab, click **New**.
5. Enter a name and a version number for your new decision matrix version.
    
    For standard matrices, Salesforce recommends specifying the decision matrix name with a Vn suffix and a number that's one greater than the current version number.
6. Add a start date time and, if necessary, an end date time for the version.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
    
    Tip Set the start date time for the new version to the end date time of the previous version. Or set a start date time before the end date time of the previous version, and then set different rank numbers for the versions.
7. Enter a rank.
8. Save your work.
9. Click the link for the version that you created.
10. Enter the row data:
    
    - To enter new row data from a CSV file, click **Upload CSV File**, and then upload the appropriate file from your computer.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
        
        Important Ensure that the column names in the CSV file and the decision matrix match exactly.
        
        If after uploading the CSV file you don't see the rows, refresh the browser.
    - To enter row data from a previous version of the matrix:
        1. [Download the decision matrix data to a CSV file.](https://help.salesforce.com/s/articleView?id=ind.download_decision_matrix_data_to_a_csv_file.htm&release=264.0.0&type=5 "Download a decision matrix as a CSV file to reuse the data to create another decision matrix or to modify a large volume of data before reuploading the CSV file.")
        2. Click **Upload CSV File**, and then upload the appropriate file from your computer.
    - To enter data manually:
        1. Click **Add Row**.
        2. To add row data, click a table cell, click ![Pencil icmodify a matrix cell.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/edit_matrix_row.png) in the cell, and then enter the value.
11. Save your changes.
12. Activate your decision matrix version:
    
    Expression sets can call only active matrix versions.
    
    1. From the actions menu for the decision matrix version, select **Edit** | **Enabled**.
    2. Save your work.