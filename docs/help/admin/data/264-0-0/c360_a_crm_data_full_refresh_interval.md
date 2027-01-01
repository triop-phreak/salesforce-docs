---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1945f2400188849af321999cb896df82e3a609b6d02166050efd021a5bf5ea3b
title: Configure Periodic Full Refresh Interval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_data_full_refresh_interval.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_full_refresh_interval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c024a6508b4cdb61cf7170a0953de197ce5eff6453d8bae753113bfa78c391d8
description: The periodic full refresh schedule for a Salesforce CRM connector data stream is determined by a number of variables, including a full refresh interval that you can configure to determine when the full refresh is triggered. By default, the full refresh configurable interval is disabled (set as None). You can configure its value during a bundle or multi-object data stream deployment or for an existing data stream.
products:
  - Data 360
release: "264"
---
# Configure Periodic Full Refresh Interval

The periodic full refresh schedule for a Salesforce CRM connector data stream is determined by a number of variables, including a full refresh interval that you can configure to determine when the full refresh is triggered. By default, the full refresh configurable interval is disabled (set as None). You can configure its value during a bundle or multi-object data stream deployment or for an existing data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d73016e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73016e71 ">To configure periodic full refresh</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73016e71 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;"><span>Data 360</span> Architect permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

Configure a periodic full refresh interval during a bundle or multi-object deployment. This interval is used to determine when the full refresh is triggered.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note When your data stream is in [streaming mode](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connector_streaming.htm&release=264.0.0&type=5 "Batch and stream processing handle data differently. Batch mode checks the data once at scheduled intervals of 10-15 minutes, and then processes and stores it in a Data Lake Object (DLO) that you can access. Streaming mode processes data with minimal latency, and reflects changes as soon as they're made in the org."), you can't configure the periodic full refresh interval. To sync your data, you can set a full refresh on demand by clicking the **Refresh Now** button for that stream on the **Data Streams** tab. [Learn more about full and incremental refresh on demand](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_refresh_process_for_extraction.htm&release=264.0.0&type=5 "Data refreshes have two phases: full refresh, which replaces all destination data, and incremental refresh, which updates data between full refresh runs. You can perform both full and incremental refresh on demand. Learn about the different refresh scenarios, and the special behavior of ContentVersion and Knowledge_kav objects.").

## Configure Periodic Full Refresh Interval During a Bundle or Multi-Object Data Stream Deployment

Configure a periodic full refresh interval during a bundle or multi-object deployment. This interval is used to determine when the full refresh is triggered.

1. In Data 360, go to the Data Streams tab.
2. Click **New** on the top right to create a new data stream.
3. Select **Salesforce CRM** as the connected source.
4. Select the relevant Salesforce org.
5. On the **View Bundles** tab, select a bundle and click **Next** [(learn more about Starter Data Bundles)](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360a-starter-data-bundles.html).
6. Select the included fields and click **Next**.
7. The object table opens. Edit per object the value indicated on the **Full Refresh Interval** column. Choose between **None**, **10 Days**, **25 Days**, or **50 Days**, depending on your organization’s needs.

## Configure Periodic Full Refresh Interval for an Existing Salesforce CRM Connector Data Stream

Configure a periodic full refresh interval for an existing Salesforce CRM connector data stream. This interval is used to determine when the full refresh is triggered.

1. In Data 360, go to the Data Streams tab.
2. Select a Data Stream for the Salesforce CRM connector.
3. From the menu on the top right, select the **Edit Data Stream** option.
4. A modal titled Edit Data Stream opens. For **Full Refresh Interval**, choose between **None**, **10 Days**, **25 Days**, or **50 Days**, depending on your organization’s needs.