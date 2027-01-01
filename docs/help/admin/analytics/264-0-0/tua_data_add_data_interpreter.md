---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e82215b974ad8658531e08e56591da45be17584c266732cecacad1e4064206b
title: Prepare Excel Files for Ingestion by Using Data Interpreter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_data_interpreter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_data_interpreter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fa8f29a77752f530d30531f3ec9ac5230fa1f6ea37cb59bfd068728c6fadb4b
description: Clean your Excel files to make sure that your data has the correct structure for ingestion. The Data Interpreter cleans and structures Excel data during upload. It resolves formatting issues, such as merged headers or blank fields, and ignores non-essential images and hidden formatting.
products:
  - Tableau Next
release: "264"
---
# Prepare Excel Files for Ingestion by Using Data Interpreter

Clean your Excel files to make sure that your data has the correct structure for ingestion. The Data Interpreter cleans and structures Excel data during upload. It resolves formatting issues, such as merged headers or blank fields, and ignores non-essential images and hidden formatting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53309e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53309e56 ">To upload data into Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53309e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. On the workspace tab, select an existing workspace or create one.
2. Upload the data.
    
    - From a new workspace, click **Connect to New Data**, and then click **Upload File**.
    - From an existing workspace that includes data, click **Add**, select **New Data**, and then click **Upload File**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note If the Data Interpreter doesn't identify a field’s data type, it automatically assigns a string type to that data.
3. Select an .xlsx file and click **Open**.
4. To resolve formatting issues or create separate subtables, click **Run**.
    
    ![Running Data Interpreter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_20.png)
5. Examine detected formatting issues.
    1. Click **Review Results (Beta)** on the cleaned sheet.
        
        ![Reviewing a subtable after the Data Interpreter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_22.png)
    2. Click **View Original** to view a snapshot of your source file.
        
        ![Reviewing a subtable after the Data Interpreter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_23.png)

Supported Data Interpreter Formats

Data Interpreter can identify and resolve the listed data issues during the Excel ingestion process.

- Merged Headers
    - Combines merged cells into single, unique names for each column.
    - ![Table with two columns under a merged header.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_2.png)
    - ![Merged headers resolved.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter.png)
- Multi-row Headers
    - Connects information from the top rows to the main column header to keep the correct context.
    - ![Table with three columns under a multi-row header.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_4.png)
    - ![Three columns are now split apart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_3.png)
- Blank Headers
    - Gives a temporary name to any column that doesn’t have a header.
    - ![Table with a missing column header.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_5.png)
    - ![Missing column header resolved.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_6.png)
- Duplicate Headers
    - Adds a number to column names that are the same to make them unique.
    - ![Table with duplicate header names.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_7.png)
- Stacked Tables (Vertical)
    - Separates tables that are one on top of the other if there are two or more empty rows between them.
    - ![Two tables with separated by multiple rows](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_8.png)
    - ![Previewing one of the separated tables.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_9.png)
- Side-by-SideTables (Horizontal)
    - Separates tables that are side by side if there are two or more empty columns between them.
    - ![Side by side tables separated by a column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_10.png)
    - ![Previewing one of the separated tables.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_11.png)
- Empty Columns
    - Removes single empty columns that don’t have any titles.
    - ![Table with a missing column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_12.png)
    - ![Table with with missing column removed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_13.png)
- Hidden Data
    - Reads and processes data even if it is in hidden rows or columns.
    - ![Table with collapsed data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_14.png)
    - ![Table with all rows revealed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_15.png)
- Grouped Data
    - Reads data inside collapsed or hidden groups as normal.
    - ![Table with hidden data.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_16.png)
    - ![Table with all data revealed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_17.png)
- Conditional Formatting
    - Processes data that has color rules or special formatting applied.
    - ![Table with a column with conditional formatting showing values ranging from red to green.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_18.png)
    - ![Table with all conditional formatting removed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_data_interpreter_19.png)

The Data Interpreter ignores the listed data issues to make sure that your dashboard remains clean and focused only on your data.

- Page Layout Breaks
- Object Linking and Embedding (OLE)
- Charts and Images
- Rich Text
- Extra Text
- Hyperlinks
- Filters
- Frozen Panes
- Comments