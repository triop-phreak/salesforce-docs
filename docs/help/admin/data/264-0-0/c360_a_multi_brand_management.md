---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2288c1264fc68bf84182ee97217f1f9d6a395b022ea71e072928cf66999bab2c
title: Multi-Brand Management in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_multi_brand_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_multi_brand_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0d57dde5d2a82f1ca0a9a6dd8ffee171a55f1714c2dc2d602c62e1bbb4ca722
description: To manage multiple brands, set up Data 360 across different location tenants.
products:
  - Data 360
release: "264"
---
# Multi-Brand Management in Data 360

To manage multiple brands, set up Data 360 across different location tenants.

Data 360 can combine multiple Engagement accounts’ EID data into one Data 360 org.

Within one Engagement EID, you can selectively map multiple business units (BU) to get data flowing into Data 360, which tracks the data lineage of this data. You can also add the data lineage field to filter out different BUs’ data to create a segment with only selected BUs.

Data 360 doesn’t segregate data by users or apply any data filter automatically with the exception of GDPR flags.

For the CRM connector, Data 360 can be installed in any CRM org.

![Example image of how Data 360 orgs relate to each other.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Help_CDP_MultiBrandMgmt_100522_zh.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example If you have CRM 1 with Sales Cloud in the UK and another CRM 2 in France, you can install the Data 360 app into either CRM or a new one. Multiple CRMs’ data can flow into one Data 360 org.