---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e450f99b24bc72b6691439bdebea9a3c9122813db1b9aa8215f1f192466c44cf
title: ConnectApi.ChangeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0a4b6e02677cb565e236269957678da0f311dcb3735afe2aea7894b75442980
products:
  - Salesforce Platform
---

# ConnectApi.ChangeInputRepresentation

A list of changes to OrderItemSummaries that make up an order change, such as a cancel or return.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ChangeItemInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item.md)>|List of changes to OrderItemSummaries.|Required|48.0|

**See Also**  


-   [previewCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewcancelordersummaryid-changeinput)
-   [previewReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewreturnordersummaryid-changeinput)
-   [submitCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitcancelordersummaryid-changeinput)
-   [submitReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitreturnordersummaryid-changeinput)

