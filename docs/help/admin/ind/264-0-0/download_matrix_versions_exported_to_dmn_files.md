---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eada1c1f07cd7dfdb0e653d577d87a9b18a7c45c7d6cb03f3d17fb00f7f3fd8
title: Export and Download Matrix Versions Exported to DMN Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/download_matrix_versions_exported_to_dmn_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.download_matrix_versions_exported_to_dmn_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af45e1743f0bf9cd2b26c7663cec08e751560dda867cd092b254c45068550903
description: Export decision matrix versions to Decision Model Notation (DMN) files from the Business Rules Engine app. The exported files can be downloaded from the record detail page of a decision matrix version. DMN is a standardized specification for writing business rules. With DMN files, you can reuse matrix versions created in Business Rules Engine in any tool that supports DMN files.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Export and Download Matrix Versions Exported to DMN Files

Export decision matrix versions to Decision Model Notation (DMN) files from the Business Rules Engine app. The exported files can be downloaded from the record detail page of a decision matrix version. DMN is a standardized specification for writing business rules. With DMN files, you can reuse matrix versions created in Business Rules Engine in any tool that supports DMN files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13576e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13576e69 ">To view and download decision matrix versions exported to DMN files: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13576e69 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

You can view the matrix versions exported to DMN files in the Related tab of a matrix version, only if the version has been exported to a DMN file using connect API.

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Select a decision matrix.
4. From the Related tab of the matrix, open the version that is to be exported to a DMN file.
5. Click **Export to DMN File**.
    
    When the export is complete, the DMN file is available for download from the Related tab of the version.
6. From the Related tab of the version, select the DMN file.
7. Download the file.

- **[Limitations for Exporting Matrix Versions to DMN Files](https://help.salesforce.com/s/articleView?id=ind.limitations_for_exporting_matrix_versions_to_dmn_files.htm&release=264.0.0&type=5)**  
    Decision matrix versions can be exported to Decision Model Notation (DMN) files from the Business Rules Engine app or by using Connect REST API. Before you attempt to export a matrix version, review these limitations.