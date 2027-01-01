---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d32bedfa9c3d9b970883ee12d7186e19c2f890ea89aa3633322a33940c5f3373
title: Changed Connect REST API in Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dro_changed_connect_rest_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_changed_connect_rest_api.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d07340774d928e02723d03c85b5e25578c2be9408cc700beca25cffee966c04
description: Drive decomposition and assetization logic, and get a comprehensive view of product attributes and their associated metadata.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST API in Dynamic Revenue Orchestrator

Drive decomposition and assetization logic, and get a comprehensive view of product attributes and their associated metadata.

Get a product attribute scope’s metadata

Make a POST request to the existing `/connect/pcm/products/bulk` resource.

If Dynamic Revenue Orchestrator is enabled, the existing `additionalFields` property of this resource supports `AttributeDefinition` as a key with these values.

- `OptOutAssetization`
- `OptOutDecompositionAction`
- `OptOutSupplementalAction`

#### See Also

- [_Revenue Cloud Developer Guide_: Bulk Product Details (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_product_catalog_bulk_product_details.htm)