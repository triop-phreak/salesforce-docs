---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f772442012f7295475897eb93c7eff5c8889c0ce6367043d5df1d122cad744
title: RebateClaim
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rebateclaim.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rebateclaim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dc265173bc18d2a0d62dc18bc81797c5e9628178e2e787d4a86d711887f1420
products:
  - Salesforce Platform
---

# RebateClaim

Represents Information about the claim submitted by the end customer or distributor for a ship and debit rebate program.

For more information, see RebateClaim in the *Automotive Cloud Developer Guide*, and *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClaimAmount`|Claim Amount|currency| | |18|2|
|`ClaimDate`|Claim Date|datetime| | | | |
|`ClaimedByAccountId`|Account ID|reference| |18| | |
|`ClaimedByAccountNumber`|Claimed By Account Number|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`Id`|Rebate Claim ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Claim Number|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParticipatingAccountId`|Account ID|reference| |18| | |
|`ParticipatingAccountNumber`|Participating Account Number|string| |40| | |
|`ProcessingStatus`|Processing Status|picklist| |40| | |
|`ProcessingStatusMessage`|Processing Status Message|string| |1333| | |
|`ProductCode`|Product Code|string| |40| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProgramReferenceNumber`|Program Reference Number|string| |40| | |
|`Quantity`|Quantity|double| | |18|2|
|`ReferencePricePerUnit`|Reference Price Per Unit|currency| | |16|2|
|`ResalePricePerUnit`|Resale Price Per Unit|currency| | |16|2|
|`SalePricePerUnit`|Sale Price Per Unit|currency| | |16|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RebateClaimFeed

Feed tracking for RebateClaim.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## RebateClaimHistory

History for tracked fields of RebateClaim.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rebate ClaimHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RebateClaimId`|Rebate Claim ID|reference| |18| | |

## RebateClaimShare

Sharing for RebateClaim.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

