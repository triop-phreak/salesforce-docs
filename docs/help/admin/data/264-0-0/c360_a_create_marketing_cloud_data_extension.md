---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a72074031a4ad104af5aaf33dc6b1949135bee31e615258b989a9689a786a260
title: Create a Data Stream from a Marketing Cloud Engagement Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_marketing_cloud_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00bca128263223d06c0cdbe738ae7f9276775d9b2a74f37181e2182a2243eaa1
description: A data extension is a table within Marketing Cloud Engagement that contains your data. Use that data in Data 360 by creating a data stream in Data 360 from a Marketing Cloud Engagement data extension.
products:
  - Data 360
release: "264"
---
# Create a Data Stream from a Marketing Cloud Engagement Data Extension

A data extension is a table within Marketing Cloud Engagement that contains your data. Use that data in Data 360 by creating a data stream in Data 360 from a Marketing Cloud Engagement data extension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62456e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62456e66 ">To create a data stream</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62456e66 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you complete these steps, choose your extract mode and refresh mode carefully. You can't change them after the first extraction.

Marketing Cloud Engagement only processes full extracts daily. Since Data 360 checks hourly, you see 24 refreshes in the Data Stream tab, but only one extract processes.

Marketing Cloud Engagement processes delta extracts hourly. If you create a data stream with a delta extract selected, a full extract and ingestion occurs on the first run. After that, only deltas have hourly extracts. For both extract modes, the remaining refreshes show zero rows processed due to no new data from Engagement.

1. In Data 360, go to Data Streams, and click **New**.
2. Select **Marketing Cloud** as the data source, and click **Next**.
3. From Connections, select the Marketing Cloud Engagement connection you want to configure.
4. For the connection's business units, select the appropriate data spaces needing mapping.
5. Choose a data extension.
    1. Select a business unit in the context filter dropdown to view its data extensions.
    2. Select the data extension to import.
6. (Optional) Change the object label or object API name.
7. Select the category and define the primary key.
8. Review the field list, and optionally edit the field label, field API name, and data type.
9. (Optional) To cleanse your source data or get new fields, add formula fields.
10. Configure the data stream name, extract mode, refresh mode, and schedule.
    
    For data streams that use the **Delta Extract by Date** extract mode, optionally select a **Full Refresh Interval** to schedule a periodic full refresh that removes records deleted in Marketing Cloud Engagement. The default is **None**. See [Delta Extract](https://help.salesforce.com/s/articleView?id=data.c360_a_incremental_replace.htm&release=264.0.0&type=5 "Marketing Cloud Engagement supports two delta extract modes, by date and by number. Delta extracts send only new and updated rows.").
    
    If a data extension extraction has previously occurred, the extract mode and the refresh mode are unavailable. Deleting and recreating the stream doesn’t enable these modes. To extract data using a different method, create a data extension with a unique name to use with the new data stream. You can still change the data stream name and full refresh interval.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Delta extracts require a number or date field.
11. Click **Deploy**.
12. To map the data source object to the data model, go to Data Streams home page and click **Start Data Mapping**.

When the data extension is extracted for the first time, it takes up to 24 hours for data to be available in the system. After the first 24 hours, data is populated according to the frequency indicated in the data stream settings. Delta extracts load the previous 90 days of data when the data stream is initially configured. Subsequent runs load only new or updated records. For Engagement type, Data 360 extracts the last 90 days of data and for Profile type, the entire dataset is extracted.

To change the full refresh interval for an existing data stream, select the data stream, and from the menu on the top right, select **Edit Data Stream**.

- **[Data Extension Considerations for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_extensions.htm&release=264.0.0&type=5)**  
    If you ingest a data extension into Data 360, you should be aware of some core functionality within Marketing Cloud Engagement and how they operate within Data 360.
- **[Extract Mode for a Marketing Cloud Engagement Data Extension in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_extract_settings.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement Connector Extract mode dictates how Data 360 exports and imports data from Marketing Cloud Engagement.
- **[Refresh for Data Extension Data Streams](https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_now.htm&release=264.0.0&type=5)**  
    For a data extension data stream with the refresh mode of upsert, you can choose to perform either an incremental or a full data refresh.