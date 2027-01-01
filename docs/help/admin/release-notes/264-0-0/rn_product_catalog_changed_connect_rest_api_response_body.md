---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a47a47bc581daa9f6c81c97d95baf8ab0d6fa3d5b3a9bcd62d2a93a472ee1df7
title: Changed Connect REST APIs in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_catalog_changed_connect_rest_api_response_body.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_changed_connect_rest_api_response_body.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 899b14fcfd4df2592deb1730b9adfd07ee44bf80a2cb89e7df3f37cd8c451ec0
description: Present a product's attribute categories in a consistent, predetermined order. The single and bulk Product Detail APIs now return the display sequence of each attribute category in the response.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect REST APIs in Product Catalog Management

Present a product's attribute categories in a consistent, predetermined order. The single and bulk Product Detail APIs now return the display sequence of each attribute category in the response.

## Changed Connect REST API Response Bodies

Attribute Category and Product Attribute Category

These response bodies have this new property.

- `sequence`—Specifies the display order of the attribute categories in a product's details.

#### See Also

- [_Revenue Management Developer Guide_: Product Catalog Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_catalog_management_business_api.htm)