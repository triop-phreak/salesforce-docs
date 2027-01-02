---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 121718f5545054e85862583419c8e969dbdbbdaeaa4638e484382ad9569adb82
title: ConnectApi.ReturnOrderLineItemFeeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-return-order-line-item-fee.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-return-order-line-item-fee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 258ca1a4ba36cf9e3b200a31f5a282970c98324ae5b43260a0caaf89329d0931
products:
  - Salesforce Platform
---

# ConnectApi.ReturnOrderLineItemFeeInputRepresentation

Data for creating a ReturnOrderLineItem that represents a return fee.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Value used to calculate the fee amount, as described by the `amountType`. It must be a positive value.|Required|56.0|
|`amountType`|String|Describes how the fee amount is calculated. It can have one of these values:<ul><li>`AmountTaxOnly`—Value of `amount` is the tax-only adjustment only. Available in version 65.0 and later.</li><li>`AmountWithTax`—Value of `amount` is the fee amount, including tax.</li><li>`AmountWithoutTax`—Value of `amount` is the fee amount, not including tax. Tax is calculated on the value and added.</li><li>`Percentage`—Value of `amount` is a percentage. To determine the fee amount, `amount` is divided by 100, and then multiplied by the TotalPrice and TotalTaxAmount of the associated OrderItemSummary, prorated for the quantity being returned.</li><li>`PercentageGross`—Value of `amount` is a percentage. To determine the fee amount, `amount` is divided by 100, and then multiplied by the TotalLineAmountWithTax of the associated OrderItemSummary, prorated for the quantity being returned.</li><li>`ProductOnly`—Value of `amount` is the product-only adjustment only. Available in version 65.0 and later.</li></ul>|Required|56.0|
|`description`|String|Description of the fee.|Required|56.0|
|`product2Id`|String|ID of the product representing the fee.|Required|56.0|
|`reason`|String|Reason for the fee. The value must match an entry in the ReturnOrderLineItem object’s ReasonForReturn picklist.|Required|56.0|

**See Also**  


-   [ConnectApi.ReturnOrderInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-return-order.md)
-   [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#createreturnorderreturnorderinput)
-   [ConnectApi.ReturnOrderLineItemInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-return-order-line-item.md)

