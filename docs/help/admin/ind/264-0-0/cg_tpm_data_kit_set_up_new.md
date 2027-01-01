---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88c41cc6693290d7749c640a9ff0eed38359c8cc5c48f98f8184a7411fb18cec
title: Set Up the Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_data_kit_set_up_new.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_kit_set_up_new.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 947fb54c99c3d14f04234a966e3e261858948abff24ce4fd66b6e31abc5401b9
description: After you install a data kit package, deploy it to make its data streams, data model objects, and streaming data transforms available in your org.
products:
  - Consumer Goods
release: "264"
---
# Set Up the Data Kit

After you install a data kit package, deploy it to make its data streams, data model objects, and streaming data transforms available in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Deploying a data kit makes its components available in your environment.

1. From the Setup gear icon, select **Data Cloud Setup**.
2. Enter Data Kits in the Quick Find box, and then select **Data Kits**.
3. Go to the Data Kit for Trade Promotion Management.
4. Click **Deploy Data Kit** in the top-right corner.
    
    The data kit components are deployed to your environment.

- **[Create Streaming Data Transforms](https://help.salesforce.com/s/articleView?id=ind.tpm_data_cloud_transforms.htm&release=264.0.0&type=5)**  
    Use a streaming data transform to clean ingested data. The source and target data lake objects (DLO) must be different.