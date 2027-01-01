---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecd3b87167753a90744d89b7004cc015456ae711cd792aad1e52947c370cec57
title: Create or Modify Decision Matrices by Using CSV Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/use_csv_files_to_create_modify_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.use_csv_files_to_create_modify_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4f75d9a8fe5744ce80f812a752a483ac62b8599001a7ef9b4b0875e5e1b18be
description: Use CSV files to create or update decision matrices to save time and effort, especially if you're dealing with sizable data. Create the CSV file in the specified format to successfully add data to a decision matrix version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create or Modify Decision Matrices by Using CSV Files

Use CSV files to create or update decision matrices to save time and effort, especially if you're dealing with sizable data. Create the CSV file in the specified format to successfully add data to a decision matrix version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5855e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5855e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5855e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5855e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5855e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

- **[Considerations for Preparing a CSV File for Upload](https://help.salesforce.com/s/articleView?id=ind.considerations_for_csv_file_upload.htm&release=264.0.0&type=5)**  
    Let’s look at the prerequisites and considerations to prepare your CSV file. Ensure that the file complies with the specified format to make sure that your CSV upload goes smoothly and that all the data is added or updated successfully.
- **[Create a Standard Decision Matrix by Using a CSV File](https://help.salesforce.com/s/articleView?id=ind.create_a_matrix_by_uploading_a_csv_file.htm&release=264.0.0&type=5)**  
    Use a CSV file to create decision matrices, especially if you're dealing with sizable data, and save the time and effort of manually creating column headers and adding row data.
- **[Modify a Standard Decision Matrix by Using a CSV File](https://help.salesforce.com/s/articleView?id=ind.modify_decision_matrix_using_csv_file.htm&release=264.0.0&type=5)**  
    Use a CSV file to update the data in decision matrices to save the time and effort of manually updating the data, especially if you're dealing with sizable data. When you use a CSV file to update an existing matrix version, only row data is updated.