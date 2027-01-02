---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbaf1f890a1ffaa325eca91ca5849477a8ca98a0596fc185ae69f07505330663
title: ConnectApi.ChangeItemFee​InputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-item-fee.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item-fee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b885b4d92ea7a6a3ffc5feceecd32a7fc791e08420e926fcf2594a2dcb7624a
products:
  - Salesforce Platform
---

# ConnectApi.ChangeItemFee​InputRepresentation

Input representation for Change Item Fee Input

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Positive value used to calculate the fee amount, as described by the `amountType`.|Required|57.0|
|`amountType`|String|Describes how the fee amount is calculated. Valid values are:<ul><li>`AmountWithTax`—Value of `amount` is the fee amount, including tax.</li><li>`AmountWithoutTax`—Value of `amount` is the fee amount, not including tax. Tax is calculated on the value and added.</li><li>`Percentage`—Value of `amount` is a percentage. To determine the fee amount, `amount` is divided by 100, and then multiplied by the TotalPrice and TotalTaxAmount of the associated OrderItemSummary, prorated for the quantity being returned.</li><li>`PercentageGross`—Value of `amount` is a percentage. To determine the fee amount, `amount` is divided by 100, and then multiplied by the TotalLineAmountWithTax of the associated OrderItemSummary, prorated for the quantity being returned.</li></ul>|Required|57.0|
|`description`|String|Description of the fee.|Required|57.0|
|`priceBookEntryId`|String|ID of the price book entry associated with the fee product.|Required unless price books are optional in the org|57.0|
|`product2Id`|String|ID of the product representing the fee.|Required|57.0|
|`reason`|String|Reason for the fee. The value must match an entry in the OrderProductSummaryChange object’s Reason picklist.|Required|57.0|

**See Also**  


-   [ConnectApi.ChangeInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-change.md)
-   [ConnectApi.ChangeItemInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-change-item.md)
-   [previewCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewcancelordersummaryid-changeinput)
-   [previewReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#previewreturnordersummaryid-changeinput)
-   [submitCancel(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitcancelordersummaryid-changeinput)
-   [submitReturn(orderSummaryId, changeInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#submitreturnordersummaryid-changeinput)

