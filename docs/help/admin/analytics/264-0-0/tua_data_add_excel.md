---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9164e9b64a50560b75bd85fbe1f3c0d7daf0d3ccbe70ab78e8846fbcb6356ec
title: Upload Data to a Tableau Next Workspace That Use an Excel File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_excel.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_excel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14343ee74ebf76848718d296eba822f3a47bcccf6a84a00a011d73186917530c
description: Convert local Excel data into native Data Cloud assets for semantic models and visualizations. Tableau Next supports Excel files up to 100 MB and 500 columns.
products:
  - Tableau Next
release: "264"
---
# Upload Data to a Tableau Next Workspace That Use an Excel File

Convert local Excel data into native Data Cloud assets for semantic models and visualizations. Tableau Next supports Excel files up to 100 MB and 500 columns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45127e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45127e56 ">To upload data into Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45127e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For more information on what’s supported for Excel files, see [File Upload Processing Modes and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_data_upload_limits.htm&language=en_US).

1. On the workspace tab, select an existing workspace or create one.
2. Upload the data.
    - From a new workspace, click **Data**, select **From File Upload**, and then click **Upload File**.
    - From an existing workspace that already includes data, click **Add**, select **Data**, and then click **From File Upload**.
3. Select a file and click **Open**.
4. Inspect the fields and sample data to verify that the data is appearing correctly. See [Review Data Upload to Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_review_data.htm&release=264.0.0&type=5 "After you upload an existing data asset or a file to a Tableau workspace, you can review the fields and data types, along with up to 100 rows of data in each field. After reviewing, you can use newly uploaded data immediately for models or visualizations.").
5. To add the data to Data 360, select one or more sheets and click **Create Data Lake Object**.
    
    You can also use the data to create a semantic model or visualization.

- **[Prepare Excel Files for Ingestion by Using Data Interpreter](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_data_interpreter.htm&release=264.0.0&type=5)**  
    Clean your Excel files to make sure that your data has the correct structure for ingestion. The Data Interpreter cleans and structures Excel data during upload. It resolves formatting issues, such as merged headers or blank fields, and ignores non-essential images and hidden formatting.

#### See Also

- [_Salesforce Help_: File Upload Processing Modes and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_data_upload_limits.htm&language=en_US)