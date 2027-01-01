---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4132df341642639e2e028a62fad99e298cc0c22f4c2a610a361ce72d69e2776f
title: Download Decision Matrix Data to a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/download_decision_matrix_data_to_a_csv_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.download_decision_matrix_data_to_a_csv_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f957a60ab1e011eb42d9752ff672d12151202cc9e9be1faf708181af599584e
description: Download a decision matrix as a CSV file to reuse the data to create another decision matrix or to modify a large volume of data before reuploading the CSV file.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Download Decision Matrix Data to a CSV File

Download a decision matrix as a CSV file to reuse the data to create another decision matrix or to modify a large volume of data before reuploading the CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3357e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3357e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3357e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3357e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3357e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. On the Decision Matrix tab, click the name of the matrix.
2. On the record page of the matrix, on the Related tab, click the link for the matrix version.
3. Click **Generate CSV File**.
4. From the App Launcher, find and select **Files**.
5. Find the generated CSV file.
    
    The file name syntax is `matrix version name_timestamp.csv`. For example: `StudentDiscountEligibility V1_2021-08-04 14_37_45.csv`.
6. From the Show Actions menu for the file, click **Download**.
    
    The CSV file downloads to your computer.