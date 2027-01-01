---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fc739a7cd970292bfc27f6f2c3b4dd77ecb729ac5d38c08a04f04036c390989
title: Connected Assets Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_dcv_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a96594df0040684c0a8947f0d08d19dc3697c250976270430e2fbb3883ae0dd
description: Model and store information on asset operations, operator behavior, types of faults, and other asset data in Data Cloud by using data model objects (DMOs). The Salesforce Standard Data Model SSOT package contains asset telematics data model objects that companies use to store data for assets. Use the asset data for segmentation, activation, analytics, or any other operation in Data Cloud.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Connected Assets Data Model Objects

Model and store information on asset operations, operator behavior, types of faults, and other asset data in Data Cloud by using data model objects (DMOs). The Salesforce Standard Data Model SSOT package contains asset telematics data model objects that companies use to store data for assets. Use the asset data for segmentation, activation, analytics, or any other operation in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

After you import your asset data into Data Cloud, map the data to the required DMOs before using it in Data Cloud. To get started with data mapping, add a connected data source to Data Cloud. After you connect a source, Data Cloud accesses the source so that you can create mapping sets between objects and fields within it and the Customer 360 Data Model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_note.png)

Note To see a list of all data model objects in the Customer 360 Data Model, see [Standard Data Model Objects (DMOs)](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_DataModelObjects.htm).

Create data streams to ingest the asset telematics data from external systems, such as telematics service companies, into Data Cloud. Data ingested by all data streams is written to data lake objects (DLOs). You can then map the data lake objects to the predefined data model objects to organize the unrefined data. You don’t need to store this high-volume data in your CRM org. You can keep refreshing this data in Data Cloud in near real-time, and create critical insights around asset operations and operator performance. The insights help you make data-driven decisions and create personalized and targeted customer services.