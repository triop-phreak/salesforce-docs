---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f1545febe0ae8e66fc919aac93b5dd63b236edf80dc2afc941d4f12f0fbbaea
title: ccdl_product_bundle_component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product_bundle_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product_bundle_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7c185adacf878da46776365558dcd4f3d1a28ef0d24e6edac0520428664d0f0
description: Contains B2C Commerce product bundle composition. Each record maps a bundle product to one of its component products within a catalog.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product\_bundle\_component

Contains B2C Commerce product bundle composition. Each record maps a bundle product to one of its component products within a catalog.

Default refresh frequency: **Daily**.

Primary Key: unique\_id.

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| bundleProductId | String | Product identifier of the bundle. Links to ccdl\_product |
| catalogId | String | Catalog identifier |
| componentProductId | String | Product identifier of the component in the bundle. Links to ccdl\_product |
| tenantId | String | Tenant identifier |
| unique\_id | String | Unique record identifier, in the format catalogId.bundleProductId.componentProductId |
| version | String | Schema version identifier |