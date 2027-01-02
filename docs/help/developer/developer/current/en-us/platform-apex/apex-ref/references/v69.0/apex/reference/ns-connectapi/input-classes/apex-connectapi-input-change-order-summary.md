---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b44955443b37c0efc3a366c5bc3e0ab10f0768e017127ff1653d69ec69f9a9b9
title: ConnectApi.ChangeOrderSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-order-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0e8edc6deca47602f485c5e925f87bd7b36b7a4ec3453cb599e20f087bb3de4
products:
  - Salesforce Platform
---

# ConnectApi.ChangeOrderSummaryInputRepresentation

A change to an order summary. There are several general validations for this input. The maximum number of changes allowed per request is 100. You must include at least one change for an entity, and each change that's associated with an entity counts as one change. You can modify only order item summaries in Ordered status.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeOrdersReferenceNumber`|String|The order reference number value for the Change Order associated with the current request.|Optional|66.0|
|`changeReason`|String|The reason for the change. It has to be an active Picklist value from the OrderItemSummaryChange entity Reason field.|Required|66.0|
|`orderAdjustmentGroupSummaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ChangeOrderAdjustmentGroupSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-adjustment-group-summary.md)>|The list of order adjustment group summaries changes.|Optional|66.0|
|`orderDeliveryGroupSummaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ChangeOrderDeliveryGroupSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-delivery-group-summary.md)>|The list of order delivery group summaries changes.|Optional|66.0|
|`orderItemAdjustmentLineSummaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ChangeOrderItemAdjustmentLineSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-item-adjustment-line-summary.md)>|The list of order item adjustment line summaries changes.|Optional|66.0|
|`orderItemSummaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ChangeOrderItemSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-item-summary.md)>|The list of order item summaries changes.|Optional|66.0|
|`orderItemTaxLineItemSummaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ChangeOrderItemTaxLineItemSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-item-tax-line-item-summary.md)>|The list of order item tax line item summaries changes.|Optional|66.0|
|`orderSummary`|[SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)|The order summary sObject representation that contains the changes for the Order Summary.|Optional|66.0|

