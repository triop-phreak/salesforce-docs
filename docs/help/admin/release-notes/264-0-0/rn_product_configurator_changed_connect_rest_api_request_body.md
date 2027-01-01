---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82829bd7dbc51ffa7a0d2143aa4749b34482d49fb3b3f4135050d256efc86b66
title: Changed Connect REST API in Product Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_configurator_changed_connect_rest_api_request_body.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_changed_connect_rest_api_request_body.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb344e9da8aace9a4ace5fe5e451050b5272e95cce7bbb735fb4a804b9d4d436
description: Control what the Configuration API returns by specifying only the fields that your Configurator screen needs. The Configuration API now returns a targeted set of fields in the configurator response.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect REST API in Product Configurator

Control what the Configuration API returns by specifying only the fields that your Configurator screen needs. The Configuration API now returns a targeted set of fields in the configurator response.

## Changed Connect REST API Request Body

Configuration Input

This request body has this new property.

- `contextFieldsList`—Specifies the list of fields to return in the configurator response.

#### See Also

- [_Revenue Management Developer Guide_: Product Configurator Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_configurator_business_api_overview.htm)