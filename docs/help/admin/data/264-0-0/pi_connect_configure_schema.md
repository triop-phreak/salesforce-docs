---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35ef8fba4e4888e0468a4ab6fc59da2e5998a2ccc0a04365d681b60c50f7f68a
title: Configure the Event Log Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_configure_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_configure_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47112f102f2c26dbb3107500563454642d5cdbc1fa60931f15e148fc1eb29695
description: Map the columns of an event log to process attributes, set their data formats, and configure encoding in the Configure schema window so that Apromore imports your log correctly.
products:
  - Data 360
release: "264"
---
# Configure the Event Log Schema

Map the columns of an event log to process attributes, set their data formats, and configure encoding in the Configure schema window so that Apromore imports your log correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28974e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28974e58 ">To create event logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28974e58 ">Manage properties</td>

          </tr>
        </tbody>
      </table>

Start an event log from any source that uses a schema: upload a file, import a data model object, or connect a native Salesforce source. The Configure schema window opens with a preview of your data.

The Configure schema window shows a preview of your event log so that you map each column to a data type and a process attribute before the import completes. Apromore auto-detects predefined columns such as Case ID, Activity, Resource, Role, Start timestamp, and End timestamp by matching column names (case-insensitive). If your column names don't match these labels, Apromore won't tag them automatically, so verify all assignments before you import. You can rename a column, edit the column name in its text box. You can't rename predefined attribute columns, and Apromore preserves the original column names for downloads.

1. From the **Encoding** dropdown list, select the file encoding.
    
    Apromore auto-detects the encoding and marks it with an Auto-detected badge. The list includes these encodings.
    
    - UTF-8
    - UTF-16 LE
    - UTF-16 BE
    - Windows-1250 (Eastern European)
    - Windows-1251 (Cyrillic)
    - Windows-1252 (Latin)
    - Windows-1253 (Greek)
    - Windows-1254 (Turkish)
    - Windows-1255 (Hebrew)
    - Windows-1256 (Arabic)
    - Windows-1258 (Vietnamese)
    - Windows-31j (Japanese)
    - ISO-2022-CN (Chinese)
    - ISO-8859-1 (Latin Alphabet No.1)
    - ISO-8859-2 (Latin Alphabet No.2)
    - ISO-8859-15 (Latin Alphabet No.9)
    - Shift\_JIS (Japanese)
    - EUC-KR (Korean)
    - GB18030 (Simplified Chinese)
    - Big5 (Traditional Chinese)
2. For each column, from the type dropdown list, select a column type or attribute.
    
    The dropdown list has two sections.
    
    Column Types
    
    Case Attribute, Event Attribute, Perspective Event Attribute. A Perspective Event Attribute is an event attribute that you also make available as a perspective in Process discoverer.
    
    Predefined Columns
    
    Case ID, Activity, End timestamp, Start timestamp, Resource, Role
    
    Case ID, Activity, and End timestamp are mandatory. You assign Case ID, Activity, Start timestamp, End timestamp, Resource, and Role to only one column each. You assign Case Attribute, Event Attribute, and Perspective Event Attribute to any number of columns.
3. For each column, from the data type dropdown list, select **String**, **Integer**, **Real**, or **Timestamp**.
    
    A **Timestamp** column supports millisecond granularity and dates from 1 January 1900. For a timestamp column, Apromore detects the format automatically and marks it with a green checkmark. To view or change the format, click the checkmark, and then enter a format. If the format isn't supported, a red icon appears, and you enter the format manually.
4. To rename a column, edit the column name in its text box.
    
    You can't rename predefined attribute columns.
5. To exclude a column from the import, turn off its toggle.
    
    When you ignore a column that uses a predefined attribute, the column reverts to a standard attribute and is disabled automatically, and Apromore ignores the selected column type, such as Case ID. To ignore or restore all event attribute columns at once, click **Ignore all Event Attributes** or **Restore all to Event Attributes**.
6. To mask sensitive data in a column, select **Anonymize column** for that column.
    
    Apromore anonymizes the data in the column during upload and replaces the values with encrypted text codes. To verify an anonymized column, open the log in Portal and switch to the column's perspective.
7. To calculate start timestamps for your activities, select **Discover start timestamp**.
    
    This option is available only when you map a Resource column and an End timestamp column and no Start timestamp column is already mapped. Apromore calculates the start timestamps from the Resource and End timestamp values during upload.
8. Confirm that each requirement in the Required checklist shows a green checkmark: Case ID, Activity, Unique names, End timestamp, and Timestamp format.
    
    The **Upload** button stays disabled until you meet all requirements.
9. Click **Upload**.
10. In the Upload process log window, enter a log name and an optional description, and then click **Save**.
    
    The log name has a limit of 100 characters. The description has a limit of 255 characters.

When the import starts, a confirmation message appears. If the import fails, an error message appears with an error ID for customer support. If the log imports but some rows fail—because of a timestamp that doesn't match the specified format, or a missing Case ID, activity name, or End timestamp—a warning icon appears next to the log name in your workspace. Click the warning icon to view the invalid entries. To download a report of the first 1,000 errored rows, click **Download error report**. To delete the log from your workspace, click **Discard log**.