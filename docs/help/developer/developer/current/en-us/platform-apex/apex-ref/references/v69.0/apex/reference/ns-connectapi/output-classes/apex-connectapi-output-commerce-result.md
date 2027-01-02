---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd25387b829b785f43b7699e6180cfb1ecd6a3718c8d48193ae28687e6370e52
title: ConnectApi.CommerceResultRepresentationBase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21664ad040e5ec9b26b77d88acb84320a3fd288fc8d5e62d9803529546b66e4e
products:
  - Salesforce Platform
---

# ConnectApi.CommerceResultRepresentationBase

Base cart calculate output class.

This class is abstract.

Superclass of:

-   [ConnectApi.CalculateCartResult](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-summary-result.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`message`|String|Message related to the request.|62.0|
|`status`|String|Asynchronous processing status of the cart, if asynchronous processing is enabled for the store. This property returns `Completed` in Apex, because Apex operations always run synchronously.|62.0|

