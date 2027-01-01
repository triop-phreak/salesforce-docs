---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 999942fde4d17649423398a20fc5a4de3eab7491f776faea4e879860f0b3dcd5
title: Upload Data to a Tableau Next Workspace Using a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b3eda8bd98f8f547230eff1fcf14a77ff93477a538fa5359c9c6cfa5ed4b95f
description: Add your own data to a new or existing workspace using a CSV file. The data is parsed, verified, and added to a new data object. You can then use it in a semantic model, visualization, or dashboard.
products:
  - Tableau Next
release: "264"
---
# Upload Data to a Tableau Next Workspace Using a CSV File

Add your own data to a new or existing workspace using a CSV file. The data is parsed, verified, and added to a new data object. You can then use it in a semantic model, visualization, or dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37427e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37427e56 ">To upload data into Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37427e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

The file can be up to 2 GB or up to 1050 columns. For more information on what’s supported for CSV files, see [Supported File Formats in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&language=en_US).

1. On the workspace tab, select an existing workspace or create a new one.
2. Upload the data.
    - From a new workspace, click **Data**, select **From File Upload**, and then click **Upload File**.
    - From an existing workspace that already includes data, click **Add**, select **Data**, and then click **From File Upload**.
3. After the file is uploaded, inspect the fields and sample data to verify that the data is appearing correctly. See [Review Data Upload to Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_review_data.htm&release=264.0.0&type=5 "After you upload an existing data asset or a file to a Tableau workspace, you can review the fields and data types, along with up to 100 rows of data in each field. After reviewing, you can use newly uploaded data immediately for models or visualizations.").
4. To add the data to Data 360, click **Save**.
    
    You can also use the data to create a semantic model or visualization.

#### See Also

- [_Salesforce Help_: File Upload Processing Modes and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_data_upload_limits.htm&language=en_US)