---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1da26206a88bfa4596d4ed47adb97389130abac93d202f6925ce06493387e94
title: ConnectApi.ChangeItemFeeWithTaxInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-item-fee-with-tax.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item-fee-with-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ae7f43e883b3e1a110b82c892b0270c774af6a95bedfce8b8177fac3d4c7136
products:
  - Salesforce Platform
---

# ConnectApi.ChangeItemFeeWithTaxInputRepresentation

Input representation of a change item fee with taxes.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Positive value used to calculate the fee amount.|Required|63.0|
|`changeItemFeeTaxes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ChangeItemFeeTaxInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item-fee-tax.md)>|List of taxes associated with the change item fees.|Required|63.0|
|`description`|String|Description of the fee.|Required|63.0|
|`orderDeliveryGroupSummaryId`|String|ID of the order delivery group summary.|Required|63.0|
|`priceBookEntryId`|String|ID of the price book entry associated with the fee product.|Required unless price books are optional in the org|63.0|
|`product2Id`|String|ID of the product representing the fee.|Required|63.0|
|`reasonText`|String|Reason for the cancellation. The value must match one of the picklist values on the Reason field of the Order Product Summary Change object.|Required|63.0|

