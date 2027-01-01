---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81caaddacc4fe08ad4523f2b06dd625176d0bbb76a886fa687d5db52c7152859
title: Changed Connect REST API in Product Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_configurator_changed_connect_rest_api_response_body.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_changed_connect_rest_api_response_body.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45be092df09b37ed48fb3a21344006659e3197caba2ad965c9c79257190d25e1
description: Group Product Configurator messages together by a specific value. For example, you can group constraint issues across a set of related line items.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST API in Product Configurator

Group Product Configurator messages together by a specific value. For example, you can group constraint issues across a set of related line items.

## Changed Connect REST API Response Body

Configurator Message

This response body has this new property.

- `groupByValue`—Specifies the value from Constraint Modeling Language rule action details.

#### See Also

- [_Revenue Cloud Developer Guide_: Product Configurator Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_configurator_business_api_overview.htm)