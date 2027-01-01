---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e7e4bdaf72574851210edebb7ebdec6627511310d3c53e9355be983f024a307
title: Update Data Lake Objects with Excel and CSV File Refreshes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72e2cabbdac66ee3c6f58118a196448be9a2b176af90242519e21296548a2565
description: Keep your analytics current by replacing existing data sources with updated Excel or CSV files directly within the Data Lake Object. This streamlined upload process maintains your established data structures while ensuring users always work with the latest records.
products:
  - Tableau Next
release: "264"
---
# Update Data Lake Objects with Excel and CSV File Refreshes

Keep your analytics current by replacing existing data sources with updated Excel or CSV files directly within the Data Lake Object. This streamlined upload process maintains your established data structures while ensuring users always work with the latest records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30034e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30034e56 ">To upload data into Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30034e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

Tableau Next automatically optimizes performance by selecting the most efficient processing method based on file size and columns. For more information, [File Upload Processing Modes and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_data_upload_limits.htm&language=en_US).

1. Open the Data Lake Object for the table you want to update.
2. Click **Replace Data…**
3. Click **Upload File** and select your updated Excel or CSV file.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_important.png)
    
    Important Files are limited to 10 MB for Excel files and 100 MB for CSV files for refreshes.
4. Review the data for formatting, columns, and that sample records appear correctly.
5. Click **Save** to update your existing data table.

- **[Re-Upload Excel Files Using Data Interpreter](https://help.salesforce.com/s/articleView?id=analytics.tua_data_interpreter_excel_refresh.htm&release=264.0.0&type=5)**  
    Use the Data Interpreter during Excel (.xlsx) file re-uploads to refresh Data Lake Objects built from non-standard layouts. A built-in sheet selector enables you to manually identify specific sub-tables rather than relying on automatic matching logic.