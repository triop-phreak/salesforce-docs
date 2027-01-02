---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a0ae6d89f44af6c65f5752fe8b2bfeaed1e912140486fa878ad288dbd01d961
title: ConnectApi.OrderItemSummaryProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary-product.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-item-summary-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c45c7b65518a04958ea2ed23388abe9879323e9dcc9773918e110beae4e15eff
products:
  - Salesforce Platform
---

# ConnectApi.OrderItemSummaryProduct

Product item mapped to the order item summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`canViewProduct`|Boolean|Specifies whether the context user can view the product (`true`) or not (`false`).|51.0|
|`errorCode`|String|Error code for the product with errors.|51.0|
|`errorMessage`|String|Error message for the product with errors.|51.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)>|Map of the product fields queried.|51.0|
|`media`|[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)|Associated product media.|51.0|
|`productAttributes`|[`ConnectApi.​ProductAttributeSet​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-set-summary.md)|Summary of the product attributes.|51.0|
|`productId`|String|ID of the product.|51.0|

**See Also**  


-   [ConnectApi.OrderItemSummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-order-item-summary.md)

