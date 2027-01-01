---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebe8a463c8739e15e245e66d868a0157355e1aee0fff42d8adbd16c093ebf922
title: Import Configuration Item Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_import_ci_rltshp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_import_ci_rltshp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3fb570515d32a374dda14c2ca512c8bb956fef5144719ac414adcb06132e419
description: Import configuration item (CI) relationships in bulk by using predefined CSV templates. Use relationship imports to establish dependencies and service mappings between related CIs more efficiently in CMDB.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Import Configuration Item Relationships

Import configuration item (CI) relationships in bulk by using predefined CSV templates. Use relationship imports to establish dependencies and service mappings between related CIs more efficiently in CMDB.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have CMDB and Service Graph enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46185e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46185e71 ">To import configuration item relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46185e71 ">IT Service Configuration Item Type Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46185e71 ">To view configuration item types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46185e71 ">IT Service Configuration Item Reader</td>

          </tr>
        </tbody>
      </table>

Relationship imports associate source and target configuration items by using predefined relationship types. Import configuration items before importing relationships into CMDB. For more information, see [Import Configuration Items to CMDB](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_importci.htm&release=264.0.0&type=5 "Import configuration items (CIs) and CI tags in bulk using a predefined CSV template. Download a prestructured template that matches the selected CI type and then upload the completed CSV to import CIs into CMDB. Use this method to maintain consistency and reduce manual effort during CMDB setup."). Download the relationship templates before preparing relationship import data.

1. From App Launcher, find and select **CMDB and Service Graph**.
2. In the navigation panel, select **CI Imports and Exports** under CMDB in Administration.
3. On the **Import History** tab, click **Download Import Template**.
4. From Template Object, select **Configuration Item Relationship** and the following template ty
5. Select the relationship template that you want to download as per the following table:
6. Click **Download** to download the CSVs of these template types:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d46185e166-option" id="d46185e170">CI Relationships</th><td style="vertical-align:top;" headers="d46185e166-desc d46185e170">Defines source and target configuration items and the relationship types used during relationship import.</td></tr><tr class=""><th style="vertical-align:top;" headers="d46185e166-option" id="d46185e179">Relationship Types</th><td style="vertical-align:top;" headers="d46185e166-desc d46185e179">Lists the predefined relationship types available for relationship import.</td></tr></tbody></table>
7. Populate the downloaded CSV templates with relationship data.
    
    You can use the Relationship Types template as a reference for supported relationship types.
8. On the **Import History** tab, click **Import CI Relationships**.
9. Upload the completed relationship CSV file and wait for the upload to complete.
10. Click **Close**.
    
    You can view the relationship import status on the **Import History** tab.