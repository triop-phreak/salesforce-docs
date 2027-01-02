---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06911509b79e23c00900d2a36889bb515f0873fcfec1fd89ea89f5a77f4a3cf7
title: ClaimCoveragePaymentDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-claimcoveragepaymentdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-claimcoveragepaymentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fa553d80e0cb016a529f7143aa38b1d1ad6d7da99066955634ce3bd0c48cfc1
products:
  - Salesforce Platform
---

# ClaimCoveragePaymentDetail

Represents the claim coverage amount that must be paid to a claimant for a part replaced or replaced or a labor service performed to rectify a causal part in a defective asset. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ClaimCoveragePaymentDetail in the *Automotive Cloud Developer Guide*, *Developer Guide*, and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualExpense`|Actual Expense|currency| | |18|2|
|`AdjustedAmount`|Adjusted Amount|currency| | |18|2|
|`ChargeType`|Charge Type|picklist| |40| | |
|`ChargeTypeCodeId`|Code Set ID|reference| |18| | |
|`ClaimCoverageId`|Claim Coverage ID|reference| |18| | |
|`ClaimedAmount`|Claimed Amount|currency| | |18|2|
|`Comment`|Comment|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Claim Coverage Payment Detail ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPartReturnRequired`|Part Return Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PartyAdjustedAmountPercent`|Party Adjusted Amount Percent|percent| | |6|3|
|`PartyClaimedAmountPercent`|Party Claimed Amount Percent|percent| | |6|3|
|`PriceBookEntryId`|Price Book Entry ID|reference| |18| | |
|`ProductRelatedMaterialId`|Product Related Material ID|reference| |18| | |
|`Quantity`|Quantity|int|9| | | |
|`ReplacementPartId`|Product ID|reference| |18| | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`ReturnOrderLineItemId`|Return Order Line Item ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WorkOrderLineItemPayerCtrbId`|Work Order Line Item Payer Contribution ID|reference| |18| | |

## ClaimCoveragePaymentDetailHistory

History for tracked fields of ClaimCoveragePaymentDetail.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClaimCoveragePaymentDetailId`|Claim Coverage Payment Detail ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Claim Coverage Payment Detail History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

