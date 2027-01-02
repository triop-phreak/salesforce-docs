---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbab939d785f4b9105d4d17deb48006d308485fb0661b60372b05a207b6689a7
title: ConnectApi.AdjustItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-adjust-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-adjust-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4656d6952a3e171efd66a01987151a743fcda2c91bd01f2b1e60e8784951fb4f
products:
  - Salesforce Platform
---

# ConnectApi.AdjustItemInputRepresentation

A price adjustment to an OrderItemSummary. It only supports discounts, not increases.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`adjustmentType`|String|Describes how the amount is calculated. It can have one of these values:<ul><li>`AmountTaxOnly`—Value of amount is the tax-only adjustment only. Available in version 65.0 and later.</li><li>`AmountWithTax`—Value of amount is the adjustment, including tax.</li><li>`AmountWithoutTax`—Value of amount is the adjustment, not including tax. Tax is calculated on the value and added.</li><li>`Percentage`—Value of amount is a percentage discount. It is divided by 100, and then multiplied by the TotalPrice and TotalTaxAmount of the OrderItemSummary to determine the adjustment amount.</li><li>`ProductOnly`——Value of amount is the product-only adjustment only. Available in version 65.0 and later.</li></ul>|Required|49.0|
|`amount`|Double|Value used to calculate the adjustment amount, as described by the adjustmentType. It must be a negative value.|Required|49.0|
|`description`|String|Description of the adjustment.|Optional|49.0|
|`orderItem​SummaryId`|String|ID of the OrderItemSummary.|Required|49.0|
|`reason`|String|Reason for the adjustment. The value must match one of the picklist values on the Reason field of the OrderItemSummaryChange object.|Required|49.0|

