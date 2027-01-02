---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91e062b8ccc0c8a60ce15f62c6ec8a600d39d77ed072622023546896e3ff26b8
title: Ramp Deal Service Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-ramp-deal-service-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-ramp-deal-service-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83c0fa04d99ef3116d2e3b41c336f347499ad5a0519d85c438c560b3901151ed
products:
  - Revenue Cloud
---

# Ramp Deal Service Error Response

Output representation of the details of errors encountered during the processing of the API request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Error code from the API request. For example,` INVALID_INPUT_ERROR`.|Small, 62.0|62.0|
|`message`|String|Error message from the API request.|Small, 62.0|62.0|

