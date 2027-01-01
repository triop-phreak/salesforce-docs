---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e4bdf9e38cf8af0b29e8d9f9f191494984627e4e98c9de7763f07bc014ae761
title: Download a File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_file_folder_management_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae12616111b2791dbe42dedee4ea20dc359fc1adb9b30c62a5f8748346f9b060
description: Save an event log or process model from the Apromore workspace to your local system to share it outside the platform or keep an offline copy.
products:
  - Data 360
release: "264"
---
# Download a File

Save an event log or process model from the Apromore workspace to your local system to share it outside the platform or keep an offline copy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16631e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16631e58 ">To download event logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16631e58 ">Download logs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16631e58 ">To download process models:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16631e58 ">Download models</td>

          </tr>
        </tbody>
      </table>

You download process models as .bpmn files and event logs as .csv or .parquet files. When you export an event log, you choose the format and, optionally, a range of rows to export.

You need at least view access to every item that you select. Download isn't available for folders, and you download only one event log at a time. You download several process models together, along with a single event log, in one operation.

1. In Apromore Portal, open the workspace and select the file that you want to download.
2. Click the **Download** icon in the top menu.
    
    Alternatively, right-click the file and select **Download**. To download several files at once, select multiple files first.
3. For an event log, in the Export log window, from the **Log format** dropdown list, select **CSV** or **Parquet**.
4. To export part of the log, in the **Row range** fields, enter a **From** row and a **To** row.
    
    If you don't specify a range, Apromore exports the first 1,000,000 rows. A range of more than 1,000,000 rows isn't supported. For export limits, see [Limits and Considerations](https://help.salesforce.com/s/articleView?id=data.pi_limits.htm&release=264.0.0&type=5 "Review the limits that apply to Apromore to plan your implementation and avoid hitting system thresholds.").
5. For an event log, click **Export**.