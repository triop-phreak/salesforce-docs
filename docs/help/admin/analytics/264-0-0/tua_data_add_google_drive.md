---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f05482bf04dabcd0495ef44c672ba3b4857304a90c950701c098de5dddff4d4
title: View and Use Google Drive Data in Your Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_google_drive.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_google_drive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d87bdb69a9b9578138bf4ac615e0f34e3d189c146745c247e22f73c03e7797a3
description: Work with Google Drive data in Tableau Next using an admin-managed connection. Analysts can browse and select CSV, XLSX, and Google Sheets files from authorized Shared Drives without configuring connections or managing separate login credentials.
products:
  - Tableau Next
release: "264"
---
# View and Use Google Drive Data in Your Workspace

Work with Google Drive data in Tableau Next using an admin-managed connection. Analysts can browse and select CSV, XLSX, and Google Sheets files from authorized Shared Drives without configuring connections or managing separate login credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32723e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32723e56 ">To set up and upload data from a Google Shared Drive into Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32723e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> and Salesforce System Administrator permission set </td>

          </tr>
        </tbody>
      </table>

For more information on what’s supported for Excel files, see [File Upload Processing Modes and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_data_upload_limits.htm&language=en_US).

1. On the workspace tab, select an existing workspace or create one.
2. Upload the data.
    - From a new workspace, click **Data**, select **From Connector**, and select **Google Drive**.
    - From an existing workspace, click **Add**, select **Data**, select **From Connector**, and then click **Google Drive**.
3. Click the Google Drive connector and give it a name.
4. Confirm the checkbox and click **Sign In**.
5. To browse and select your data sources, authenticate your connection through the OAuth login flow.
6. Connect to a file.
7. Inspect the fields and sample data to verify that the data is appearing correctly. See [Review Data Uploaded to Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_review_data.htm&type=5&language=en_US) for more information.
8. To add the data to Data 360, click **Save**.
    
    You can also use the data to create a semantic model or visualization.

- **[Replace the Source File for a Google Drive Data Lake Object (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_replace_gdrive_dlo.htm&release=264.0.0&type=5)**  
    Replace the source file for an existing Google Drive data lake object (DLO) when a file becomes outdated or the owner account is inactive. Select a file from the original Google Drive connection or a different connection without recreating the DLO or its refresh schedule.