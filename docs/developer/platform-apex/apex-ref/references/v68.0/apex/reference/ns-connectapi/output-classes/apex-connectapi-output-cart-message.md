---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c672475076837530eedbb733effef4e35f115e67c37332cd36dba13f470c9a04
title: ConnectApi.CartMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-message.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eacc64baa486215c78d6d12ee1b9e8f897bb3079caad7b923625a285047f610
products:
  - Salesforce Platform
---

# ConnectApi.CartMessage

Cart message.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`message`|String|Cart message.|49.0|
|`messageId`|String|ID of the object supplying the message.|49.0|
|`relatedEntityId`|String|ID of the entity, for example, cart, cart item, or cart tax, associated with the message.|49.0|
|`severity`|[`ConnectApi.​CartMessageSeverity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartmessageseverity)|Severity of cart message. Values are:<ul><li>`Error`</li><li>`Info`</li><li>`Warning`</li></ul>|49.0|
|`type`|String|Type of message. Standard values include `Inventory`, `Taxes`, `Pricing`, `Shipping`, `Entitlement`, `SystemError`, and `Other`.|49.0|
|`visible`|Boolean|Specifies whether the message is visible (`true`) or dismissed (`false`).|49.0|

**See Also**  


-   [ConnectApi.CartMessagesSummary](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cart-messages-summary.md)

