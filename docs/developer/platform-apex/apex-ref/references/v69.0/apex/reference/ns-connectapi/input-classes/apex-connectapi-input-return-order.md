---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe571e6d2dcc017930beea5ef0cab963c388800349deb6123c7d4419103427ad
title: ConnectApi.ReturnOrderInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-return-order.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c166686d78130817c27c3dca197b0b9a807d9fdaeb01db753466cda729a5acd
products:
  - Salesforce Platform
---

# ConnectApi.ReturnOrderInputRepresentation

Data for creating a ReturnOrder and ReturnOrderLineItems.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`orderSummaryId`|String|ID of the OrderSummary containing the items to be returned. The OrderSummary’s OrderLifeCycleType must be Managed.|Required|50.0|
|`refundInstructionsHint`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.RefundInstructionsHintInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refund-instructions-hint.md#connectapirefundinstructionshintinputrepresentation)>|The payment credit sequence, credit types, and refund sequence that provide information for optimal refund processing.|Optional|65.0|
|`returnOrder​LifeCycleType`|String|The LifeCycleType of the ReturnOrder. Possible values are:<ul><li>Managed—Process the ReturnOrder using the APIs and actions. It can generate change orders and affects financial fields and rollup calculations.</li><li>Unmanaged—The ReturnOrder is for tracking purposes only. It isn’t involved in any financial calculations and doesn’t generate any change orders. The system doesn’t prevent the creation of duplicate ReturnOrderLineItems in an unmanaged ReturnOrder for the same OrderItem.</li></ul>|Required|51.0|
|`returnOrderLineItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ReturnOrderLineItemInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-line-item.md#connectapireturnorderlineiteminputrepresentation)>|List of data for creating ReturnOrderLineItems.|At least one element is required|50.0|
|`status`|String|Status to assign the ReturnOrder. This value must match an entry in the ReturnOrder object’s Status picklist.|Required|51.0|

**See Also**  


-   [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#createreturnorderreturnorderinput)

