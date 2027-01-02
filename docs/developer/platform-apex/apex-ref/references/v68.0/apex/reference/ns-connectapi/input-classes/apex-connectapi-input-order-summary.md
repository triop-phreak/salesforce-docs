---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d9858bde44e13a97eeba8fa6b9e3d2c70385f38e765f24cb105cc0746420978
title: ConnectApi.OrderSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-order-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-order-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9883374be7178aa3f6d2e69ca4cb365393ec91ea799bee03110d69d33c8b6066
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryInputRepresentation

An order from which to create an OrderSummary. Optionally, you can specify OrderSummary-specific information such as its Status and whether it is managed in Salesforce Order Management.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`businessModel`|String|The order’s business model. It can have one of these values:<ul><li>B2B</li><li>B2C</li></ul>|Optional|53.0|
|`externalReference​Identifier`|String|Used internally to prevent duplicate records. This value is case-sensitive.|Optional|56.0|
|`name`|String|Specifies an OrderNumber to assign to the order summary.|Optional|50.0|
|`orderId`|String|ID of the original order.|Required|48.0|
|`orderLifeCycleType`|String|Specifies whether the order is managed in Salesforce Order Management or by an external system. It can have one of these values:<ul><li>`MANAGED`—Managed in Salesforce Order Management.</li><li>`UNMANAGED`—Managed by an external system.</li></ul>If no value is specified, the default is `MANAGED`.|Optional|49.0|
|`sourceProcess`|String|Describes the order process creating the OrderSummary. It can have one of these values:<ul><li>`Exchange—An Exchange process.`</li><li>`OrderOnBehalf`—An Order on Behalf Of process.</li><li>`Standard`—Any process other than Exchange or Order on Behalf Of.</li></ul>If no value is specified, the default is `Standard`.|Optional|57.0|
|`status`|String|Specifies a status to assign to the order summary. The value must match one of the picklist values on the Status field of the OrderSummary object.|Optional|50.0|

**See Also**  


-   [createOrderSummary(orderSummaryInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummarycreation-static-methods.md#createordersummaryordersummaryinput)

