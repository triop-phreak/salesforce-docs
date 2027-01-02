---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87395446c9689d9e1eb050ac2648cc9abd3d7161ac4dd79b9efea7501015eaee
title: ConnectApi.ChangeItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb417a82ca52180e14102b64f41f27b58c22c3b6d1758df3255c2badb1ea6d07
products:
  - Salesforce Platform
---

# ConnectApi.ChangeItemInputRepresentation

Change to an order item summary, such as a return or cancel. You specify whether to prorate the associated shipping charge based on the price change. The order item summary can’t be a shipping charge.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeItemFees`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ChangeItemFee`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item-fee.md)>|List of input data for fees associated with the order item being returned or canceled.|Optional|57.0|
|`orderItemSummaryId`|String|ID of the order item summary.|Required|48.0|
|`quantity`|Double|Quantity to change. Use a positive value. For example, a value of 2 means “cancel or return 2 units.”|Required|48.0|
|`reason`|String|Reason for the change. The value must match one of the picklist values on the Reason field of the OrderItemSummaryChange object.|Required|48.0|
|`reasonForChangeText`|String|Reason text used for the return insights. The value has a max of 255 characters.|Optional|59.0|
|`shippingReductionFlag`|Boolean|Specifies whether to prorate the shipping charge.|Required|48.0|

**See Also**  


-   [ConnectApi.ChangeInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-change.md)
-   [previewCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewcancelordersummaryid-changeinput)
-   [previewReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewreturnordersummaryid-changeinput)
-   [submitCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitcancelordersummaryid-changeinput)
-   [submitReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitreturnordersummaryid-changeinput)

