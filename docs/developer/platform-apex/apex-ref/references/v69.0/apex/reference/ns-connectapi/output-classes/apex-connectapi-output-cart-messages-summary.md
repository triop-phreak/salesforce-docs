---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4df90706f8a57e7e585b8bf3514f79cde92c241bfd0ddf25d7c6a8203e253413
title: ConnectApi.CartMessagesSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-messages-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-messages-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 892a6153cf5f23538be68bf0b05520402bfabc320db1e46c20aa92da5e04dca4
products:
  - Salesforce Platform
---

# ConnectApi.CartMessagesSummary

Cart messages summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCount`|Integer|In `ConnectApi.CartItemResult`, the count of messages with the `Error` severity level.|49.0|
|`hasErrors`|Boolean|Specifies whether there are messages related to the entity (`true`) or not (`false`).|49.0|
|`limitedMessages`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CartMessage`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-message.md)>|In `ConnectApi.CartItemResult`, a limited list of messages related to the cart item. In `ConnectApi.CartSummary`, each message can be related to the cart or to another cart-related entity.|49.0|
|`relatedEntityId`|String|In `ConnectApi.CartItemResult`, the ID of the related cart item. In `ConnectApi.CartSummary`, each message can be related to the cart or to another cart-related entity.|49.0|
|`totalLineItems​WithErrors`|Integer|In `ConnectApi.CartItemResult`, either `null` if the cart item has no errors or `1` if the cart item has errors. In `ConnectApi.CartSummary`, the total number of product line items that contain errors.|50.0|

**See Also**  


-   [ConnectApi.AbstractCartItem](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-abstract-cart-item.md)

