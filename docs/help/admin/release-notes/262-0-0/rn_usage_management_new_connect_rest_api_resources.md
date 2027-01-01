---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38099158f1c68ffb7711d3c3a38720e2ae92f78293b0f45d1ffb37b8026c4f5e
title: New Connect REST API in Usage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_usage_management_new_connect_rest_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_usage_management_new_connect_rest_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6854b914dc1b24adae9fe791752ea99e5e5e383f22800986c6595354bc0cb144
description: Streamline your configuration by activating a usage product and its related records in a single API request. This update eliminates the manual effort of navigating multiple pages to activate each record separately.
products:
  - Cross Cloud
release: "262"
---
# New Connect REST API in Usage Management

Streamline your configuration by activating a usage product and its related records in a single API request. This update eliminates the manual effort of navigating multiple pages to activate each record separately.

## New Connect REST API Resource

Activate usage products and related usage records

Make a POST request to the new `/services/data/v67.0/revenue/usage-management/usage-products/actions/activate` resource.

New request body: Usage Activation Input

New response body: Usage Activation

#### See Also

- [_Revenue Cloud Developer Guide_: Usage Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/usage_management_business_apis.htm)