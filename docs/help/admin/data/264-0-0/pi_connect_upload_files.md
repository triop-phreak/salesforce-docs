---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fdad2e2a3f6e2199b0e7d7bc40d300860d25b57de9e429001715fa0b7155e3a
title: Upload a File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_upload_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_upload_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32071e029c5f08e15406f15ccccfdd6baa54217ec53e53cebb6e065cb8c1e8c4
description: Add an event log or process model from your local files to the Apromore workspace to analyze your business processes or run simulations.
products:
  - Data 360
release: "264"
---
# Upload a File

Add an event log or process model from your local files to the Apromore workspace to analyze your business processes or run simulations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8920e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8920e58 ">To upload logs and models:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8920e58 ">
              <ul>
                <li>Upload logs</li>

                <li>Upload models</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You upload two types of files: process models and event logs. Apromore accepts these file formats.

Process models

.bpmn files.

Event logs

.csv. A .csv file supports tab, semicolon, and comma delimiters. Use a comma delimiter.

The maximum number of rows in an event log depends on your license tier. If a file exceeds the row limit, Apromore keeps the most recent rows and removes the oldest rows first, based on the Start timestamp or End timestamp values. For event log and upload limits, see [Limits and Considerations](https://help.salesforce.com/s/articleView?id=data.pi_limits.htm&release=264.0.0&type=5 "Review the limits that apply to Apromore to plan your implementation and avoid hitting system thresholds.").

1. In Apromore Portal, open the folder where you want to upload the file.
2. Click **Add new** and select **File upload**.
3. Drag a file into the upload area, or click **Browse** and select a file.
4. If you upload an event log whose schema matches an existing log, in the Schema configuration section, select **Reuse existing** or **Create from scratch**.
    
    Apromore identifies the most recent matching log such as the number and order of columns and column names. Select **Reuse existing** to apply that log's schema settings, or **Create from scratch** to map the columns manually.
5. Click **Select**.
6. For a process model, in the Upload process model window, enter a model name and an optional description, and then click **Save**.
    
    The model name has a limit of 100 characters. The description has a limit of 255 characters.
7. For an event log, configure the schema in the Configure schema window, and then click **Upload all**.
    
    Map each column to a process attribute, set the data formats and encoding, and meet the required mapping checklist. See [Configure the Event Log Schema](https://help.salesforce.com/s/articleView?id=data.pi_connect_configure_schema.htm&release=264.0.0&type=5 "Map the columns of an event log to process attributes, set their data formats, and configure encoding in the Configure schema window so that Apromore imports your log correctly.").

When the upload completes, a confirmation message appears. If the upload fails, an error message appears with an error ID for customer support. If the file imports but some rows fail, you download an error report that lists the failing rows and the reason for each failure.