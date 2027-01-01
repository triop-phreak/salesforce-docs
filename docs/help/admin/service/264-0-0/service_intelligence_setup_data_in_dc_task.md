---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70c788017e751ddacbc30acc2430c888c42fa2c0b11fdc3568f3de80f01d904f
title: Set Up Service Data in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_intelligence_setup_data_in_dc_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_intelligence_setup_data_in_dc_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96f6a4b0cc9b319e1e601191fd96c090541fe48f2ad4d9867c86c23ab43c226f
description: Next, deploy the Service data bundles as data streams in Data 360.
products:
  - Service Cloud
release: "264"
---
# Set Up Service Data in Data 360

Next, deploy the Service data bundles as data streams in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From the App Launcher, find and open **Data Cloud.**
2. In Data Cloud, go to the Data Streams tab and click **New**.
3. Select the Salesforce CRM connected data source and click **Next**.
4. Select your connected Salesforce org.
    
    If there’s only one Salesforce org connected to Data 360, it’s selected by default.
5. Select **Data Bundles**, then select the Service data bundle, and click **Next**.
6. Select the default data space and click **Next**.
    
    The installed objects and fields are displayed. Don’t remove the data objects, fields, or mappings because Service Intelligence relies on the standard installation to populate the dashboards correctly.
7. Click **Deploy**
    
    The Service data bundle deploys 23 data streams. The Data Streams tab displays the progress. When the data streams show an Active status, you’re ready to continue.

If you have the Knowledge and Einstein Conversation Mining features enabled, you must deploy additional data bundles. Repeat these steps for the ConversationMining and the Knowledge bundles to deploy their data streams.