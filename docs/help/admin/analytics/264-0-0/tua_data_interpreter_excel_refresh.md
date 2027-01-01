---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8af45d03737f1915c6f9e3d06996474a4ccd9754bfce331f1aec70922c05c244
title: Re-Upload Excel Files Using Data Interpreter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_interpreter_excel_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_interpreter_excel_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7fa289a7e85a88e17017143b675324aed92aa8b7da0d55297e00443d648411
description: Use the Data Interpreter during Excel (.xlsx) file re-uploads to refresh Data Lake Objects built from non-standard layouts. A built-in sheet selector enables you to manually identify specific sub-tables rather than relying on automatic matching logic.
products:
  - Tableau Next
release: "264"
---
# Re-Upload Excel Files Using Data Interpreter

Use the Data Interpreter during Excel (.xlsx) file re-uploads to refresh Data Lake Objects built from non-standard layouts. A built-in sheet selector enables you to manually identify specific sub-tables rather than relying on automatic matching logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47912e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47912e56 ">To upload data into Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47912e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Open to the Data Lake Object for the table you want to update.
2. Click **Replace Data…**
3. Click **Upload File** and select your updated Excel file.
4. Initiate the data interpreter by clicking **Run**.
    
    ![Starting the data interpreter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_interpreter_excel_refresh.png)

#### See Also

- [_Salesforce Help_: Prepare Excel Files for Ingestion by Using Data Interpreter](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_data_interpreter.htm&language=en_US)