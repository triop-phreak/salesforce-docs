---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eef150cf603264dea5b7d6675d8a6b401a0bad209d4601bab0873ed80b28bf8
title: Channel Revenue Management Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a5c57e0799f4b521da3ea1a216155c47d951f682f388f67b0402b256966f292
description: Get your Data Cloud implementation up and running by installing and deploying the predefined Channel Revenue Management data kit. This data kit packages core components, data streams, and structural definitions to safely offload complex logic to the Data Cloud Batch Transform engine.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Channel Revenue Management Data Kit

Get your Data Cloud implementation up and running by installing and deploying the predefined Channel Revenue Management data kit. This data kit packages core components, data streams, and structural definitions to safely offload complex logic to the Data Cloud Batch Transform engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Install the Channel Revenue Management Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_install_data_kit.htm&release=264.0.0&type=5)**  
    To create the necessary Data Lake Objects (DLOs) and data model objects (DMOs) for your calculations, deploy the standard package in your org.
- **[Deploy the Data Streams from Channel Revenue Management Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_deploy_data_streams.htm&release=264.0.0&type=5)**  
    Create a data stream to connect your Salesforce org to Data Cloud. These data streams ingest your rebate program rules, active members, and benefit parameters directly into the engine staging areas.
- **[Channel Revenue Management Cloud Data Streams](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_data_streams.htm&release=264.0.0&type=5)**  
    Data streams map data model objects in Data Cloud to objects in your Salesforce org. The Channel Revenue Management data kit contains predefined data streams for data model objects. The fields on the data model objects are mapped to the corresponding fields on the source objects. You can map other fields as required, or delete the mappings that you don't use.