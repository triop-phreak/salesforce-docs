---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 609e640029a7e341843571a4b7f51be4caddf2489e3ac19e38ecd180a3304d9a
title: New Connect REST APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_usage_management_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_usage_management_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302fe9429afa2e6229f6afe1a5a654f3a707fce1e3edfb2cbfcc323ed5ca3a9b
description: Improve data integrity and compliance with enhanced validation for usage-based products. Access detailed consumption insights for accurate billing and reporting.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect REST APIs

Improve data integrity and compliance with enhanced validation for usage-based products. Access detailed consumption insights for accurate billing and reporting.

Validate cross-object relationships and business rules for usage-based products

Make a POST request to the `/revenue/usage-management/usage-products/actions/validate` resource.

New request body: Usage Product Validation Input

New response body: Usage Product Validation

Trace consumption details for a specified list of liable summary IDs

Make a POST request to the `/revenue/usage-management/consumption/actions/trace` resource.

New request body: Consumption Traceabilities Input

New response body: Consumption Traceabilities

#### See Also

- [_Revenue Cloud Developer Guide_: Usage Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/usage_management_business_apis.htm)