---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 097dc9b2a37d86d7e23ae3ec6541ba2034ad5e4c70424f0db7760d8c090d3ac0
title: ConnectApi.ReturnItemsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-return-items.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb89d0235fcd02b756287af40f38c100b72363bc686e30b028adbbd7f7d7e1fe
products:
  - Salesforce Platform
---

# ConnectApi.ReturnItemsInputRepresentation

Data about products and delivery charges to return, as well as associated return fees.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`refundInstructionsHint`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.RefundInstructionsHintInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refund-instructions-hint.md#connectapirefundinstructionshintinputrepresentation)>|The payment credit sequence, credit types, and refund sequence that provide information for optimal refund processing.|Optional|65.0|
|`returnOrderItem​DeliveryCharges`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ReturnOrderItemDeliveryChargeInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-item-delivery-charge.md#connectapireturnorderitemdeliverychargeinputrepresentation)>|List of ReturnOrderLineItems to return that represent delivery charges.|Optional|52.0|
|`returnOrderItemFees`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ReturnOrderItemFeeInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-item-fee.md#connectapireturnorderitemfeeinputrepresentation)>|List of ReturnOrderLineItems to process that represent return fees.|Optional|56.0|
|`returnOrderItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ReturnOrderItemInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-item.md#connectapireturnorderiteminputrepresentation)>|List of ReturnOrderLineItems to process that represent products, along with data about how to process them.|Required|52.0|

**See Also**  


-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)

