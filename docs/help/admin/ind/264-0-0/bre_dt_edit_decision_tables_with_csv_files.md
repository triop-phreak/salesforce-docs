---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23ce0bf3bf6ba075bce05a6ad631092c379ad87eef58f132fe620134fd34906b
title: Edit Decision Tables with CSV Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_dt_edit_decision_tables_with_csv_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_dt_edit_decision_tables_with_csv_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fa946e692cd369a4b289457598a36c9d3cba5c599b8f2f08edbcb1ace721931
description: Download an existing decision table as a CSV file, make bulk edits directly in the file, and upload it back. You can either append new rows of data to an existing table, overwrite the existing values or replace the entire table with a fresh CSV file. When you overwrite, append or replace, you can also add empty rows. To start over, you can replace all the rows in the table with the rows in your CSV file.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Edit Decision Tables with CSV Files

Download an existing decision table as a CSV file, make bulk edits directly in the file, and upload it back. You can either append new rows of data to an existing table, overwrite the existing values or replace the entire table with a fresh CSV file. When you overwrite, append or replace, you can also add empty rows. To start over, you can replace all the rows in the table with the rows in your CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16725e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16725e69 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16725e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16725e69 ">To run decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16725e69 ">
              <p>Rule Engine Designer </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note You can download only those decision tables that were created using a CSV file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note Empty cells in your CSV file are stored as null values for most column types. Empty cells in Boolean columns default to false. The literal text "null" is not a valid cell value. Leave the cell empty to store a null value. For more information, see [How Null Values Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&release=264.0.0&type=5 "How decision tables treat null and blank input cells depends on the table type. In standard decision tables, use the Consider Null Values for Lookup option to control how rows with null values are matched during lookup. In advanced decision tables, Consider Null Values for Lookup isn't supported. Blank cells in optional input columns always act as wildcards and match any supplied value.").

When you upload a CSV file to an existing decision table, you choose how the file's rows are handled:

- **Append**: Adds the rows in the file as new rows. Existing rows aren't changed. You can add empty rows by using only commas in the CSV file.
- **Overwrite**: Applies the changes in the file to the existing rows by using the row IDs in the file. You can update rows, clear rows, add empty rows, and delete rows. Rows that aren't in the file aren't changed. If a row ID is not included in the file, it creates a new row.
- **Replace**: Deletes all existing rows from the table and adds the rows from your CSV file. The result is a new table that has only the data from your CSV file.

1. From the App Launcher, find and select **Business Rules Engine**.
2. Click the app navigation menu, and select **Lookup Tables**.
3. Select the decision table that you created by using a CSV file as the source.
4. On the Table tab, click **Add CSV Data**. The Add Data to Decision Table dialog box appears.
5. Select how you'd like to upload the CSV data.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_warning.png)
    
    Warning Due to some technical limitations with popular CSV editing tools, very large numeric values are converted into scientific notation. For example, if your file contains the value 619903629728, it's converted to 6.19904E+11 when the file is saved. When the file is then imported into Business Rules Engine, it causes formatting issues, resulting in failed lookups. To avoid this, follow safe editing best practices as outlined here.
    
    - Configure your CSV editor to treat numbers as text.
    - If your editor has a setting to disable scientific notation conversion for very large numbers, use the setting.
    - Consider using a specialized editor such as EmEditor, which is designed for avoiding such issues. This is especially useful for large edits.
    - For minor edits, consider using simple apps such as Notepad, which saves your content as text.
6. To add rows of data to the existing table:
    1. In Manage duplicate rows, select **Append**.
    2. Click **Upload Files**, and select the CSV file from your system that contains the new rows.
    3. Click **Add Data**. The data in the CSV file is added to the decision table as new rows.
        
        The first row in your CSV file must match the column names of the decision table.
7. To overwrite the rows of data in the existing table using row IDs:
    
    1. In Manage duplicate rows, select **Overwrite**.
    2. Click **Prepare file for download**.
        
        The existing data in the decision table is converted into a CSV file, which is hosted in Files. It takes a few minutes to prepare the CSV file. CSV files can be downloaded at any time from Files. The CSV file contains row IDs that correspond to data in the decision tables.
    3. From the App Launcher, find and select **Files**.
    4. Download the CSV file, then edit the data in the downloaded file and save your changes.
        
        The format of each row in the file determines what happens to the row.
        
          
        | Row in CSV File | Example | Result |
        | --- | --- | --- |
        | Row ID, a comma, and values | 101,Gold,true | The row is saved with the values in the file. |
        | Row ID and a comma, with no values | 101, | The row with that ID is emptied: all columns are null, except Boolean columns, which are false. |
        | Row ID only, with no comma | 101 | The row is deleted from the table. Only this row is deleted. |
        | No row ID, only comma | , | A new empty row is added. |
    5. Click **Upload Files**, and select the updated CSV file from your system.
    6. Click **Add Data**.
    
    The data in the CSV file is added to or overwrites the data in the decision table.
8. To replace all the rows in the existing table with data from a new CSV file:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note Replace is available only for decision table versions.
    
    1. In Manage duplicate rows, select **Replace**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_warning.png)
        
        Warning All existing rows in the decision table are deleted before your file is loaded, and the table contains only the rows in your CSV file. If the CSV file can’t be uploaded due to some errors, the system can’t restore the deleted rows. The decision table version is left empty, and the CSV Upload Status shows Failed. To keep a copy of the existing data, select **Overwrite** and click **Prepare file for download** and download the file from Files before you upload.
    2. Click **Upload Files**, and select the CSV file from your system that contains the new rows.
        
        The first row in your CSV file must match the column names of the decision table. Don't include a row ID column.
    3. Click **Add Data**.

To view the updated rows in your decision table, refresh the page. To verify the status of the CSV file being uploaded, see the CSV Upload Status on the Table tab.