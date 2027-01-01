---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8423a52521a60a3d1f4b0ceb7d7b0caf786f67d4f3609708b188a91141fe0f1
title: Create Standard Decision Matrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_standard_decision_matrices_0.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c3a0d4e7ba2cbcf0cb63adc2459d5ad676e98095365e776a93be64718f5793
description: You can create a standard decision matrix by uploading a CSV file, by creating a version of an existing matrix, or manually.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Standard Decision Matrices

You can create a standard decision matrix by uploading a CSV file, by creating a version of an existing matrix, or manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5771e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5771e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5771e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5771e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5771e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important

Plan your decision matrix structure before creating the matrix. After you choose the type of a decision matrix, you can't change the type.

- **[Create a Standard Decision Matrix Manually](https://help.salesforce.com/s/articleView?id=ind.create_a_standard_decision_matrix_manually.htm&release=264.0.0&type=5)**  
    If a decision matrix has only a few rows of data, creating the matrix manually is easier. When you create a decision matrix, the matrix's first version is created by default.
- **[Create or Modify Decision Matrices by Using CSV Files](https://help.salesforce.com/s/articleView?id=ind.use_csv_files_to_create_modify_decision_matrices.htm&release=264.0.0&type=5)**  
    Use CSV files to create or update decision matrices to save time and effort, especially if you're dealing with sizable data. Create the CSV file in the specified format to successfully add data to a decision matrix version.
- **[Create a Version of a Standard Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_a_new_version_of_an_existing_standard_decision_matrix.htm&release=264.0.0&type=5)**  
    Creating a version of an existing decision matrix is quicker than creating a matrix from nothing. You can create a new version from a matrix version that has at least one input and one output columns.
- **[Create a Decision Matrix Version from an Existing Version](https://help.salesforce.com/s/articleView?id=ind.create_new_matrix_version_from_selected_version.htm&release=264.0.0&type=5)**  
    To copy all the data from a selected decision matrix version to a new version easily and quickly, create the version from an existing matrix version.