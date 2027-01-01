---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73b87e67af22581e20b8357fdc79734713d17ac2e3d5c15c14afe6af2f2c86e1
title: Import a Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_import_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_import_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ec8140172722011ce0299b6ff5c2bb8467888ec5c8c850d4280ba5637cdefa0
description: Import an existing Data 360 data lake object as an event log so that you analyze process data that's already modeled in your org, without uploading a file. You can keep the event log in sync with the source object so that it updates as the underlying data changes.
products:
  - Data 360
release: "264"
---
# Import a Data Lake Object

Import an existing Data 360 data lake object as an event log so that you analyze process data that's already modeled in your org, without uploading a file. You can keep the event log in sync with the source object so that it updates as the underlying data changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17075e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17075e55 ">To import logs and models:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17075e55 ">Upload logs</td>

          </tr>
        </tbody>
      </table>

A data lake object (DLO) is a standardized way of structuring data in Data 360 so that it's consistent and ready to query across sources. Data 360 ingests data from your connected source systems and maps it to data lake objects, so your process data is often already modeled there before you open Apromore. When your process data is already modeled in Data 360 this way, you import a data lake object directly instead of uploading a file, and you reuse data that's already in your org.

When you import a data lake object, you choose whether the import is a one-time snapshot or stays connected to the source. If you enable synchronization, Apromore refreshes the event log on the schedule you set, so your analysis reflects the latest data. If you don't enable synchronization, Apromore imports the data once.

1. In Apromore Portal, open the folder where you want to import the data.
2. Click **Add new**, select **Data model object**.
3. In the Select data model object window, search for and select a dataset, and then click **Select**.
    
    Each dataset shows its source data stream and the date it was created.
4. In the Configure schema window, map each column to a process attribute, set the data formats and encoding, and meet the required mapping checklist. Then click **Upload**.
    
    Map each column to a process attribute, set the data formats and encoding, and meet the required mapping checklist. See [Configure the Event Log Schema](https://help.salesforce.com/s/articleView?id=data.pi_connect_configure_schema.htm&release=264.0.0&type=5 "Map the columns of an event log to process attributes, set their data formats, and configure encoding in the Configure schema window so that Apromore imports your log correctly.").
5. In the Upload process log window, enter a log name and an optional description.
    
    The log name has a limit of 100 characters. The description has a limit of 255 characters.
6. To keep the event log connected to the source, select **Enable synchronization with the source data model**, and then for **Update cadence**, select **Hourly**, **Daily**, **Weekly**, or **Monthly**.
    
    Apromore updates the event log at the interval you set, starting from the date and time of import. If you don't select this option, Apromore imports the data once.
7. Click **Save**.

When the import starts, a confirmation message appears. If the import fails, an error message appears with an error ID for customer support. If the import succeeds but some rows fail, you download an error report that lists the failing rows and the reason for each failure.