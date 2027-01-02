---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd91cb30239a15b45ec61ee3576202b1af625a268eab0bfe2be001ee9998996b
title: API Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-api-status-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-api-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc8c36b38d2fbefaa0086eb14e6b86d458b8ee2721bf9cbac59d8e9ceff53d2d
products:
  - Revenue Cloud
---

# API Status

Output representation of the API status.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`messages`|[CPQ Message](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-cpq-message-output.md)[]|Status messages of the API execution.|Small, 60.0|60.0|
|`status​Code`|String|Status code of the API execution.|Small, 60.0|60.0|
|`status​Message`|String|Display label for the API status.|Small, 60.0|60.0|

