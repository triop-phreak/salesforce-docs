---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b680d2489c92c2efe6ec4d8173604a6b256f8312b8f588d129df04d799486203
title: ApplicationFormProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicationformproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicationformproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad8222683178e8d17ec17320235646219d201409caf1d4698a84c6e6075e661f
products:
  - Salesforce Platform
---

# ApplicationFormProduct

Represents a junction between the application and the product requested by an applicant. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicationFormProduct in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicantVisibleStatus`|Applicant Visible Status|picklist| |40| | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DownPayment`|Down Payment|currency| | |18|2|
|`ExpcAvgBalAmt`|Expected Average Balance Amount|currency| | |18|2|
|`ExpectedTrxnCountRange`|Expected Transaction Count Range|picklist| |40| | |
|`HasElectronicStatement`|Electronic Statement|boolean| | | | |
|`Id`|Application Form Product ID|id| |18| | |
|`InitialDepositAmount`|Initial Deposit Amount|currency| | |18|2|
|`InitialDepositDate`|Initial Deposit Date|date| | | | |
|`InitialFundingMethod`|Initial Funding Method|picklist| |40| | |
|`IsAtmCardRequired`|ATM Card Required|boolean| | | | |
|`IsCheckbookRequired`|Checkbook Required|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanPurpose`|Loan Purpose|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`OwnershipType`|Ownership Type|picklist| |40| | |
|`ProductId`|Product ID|reference| |18| | |
|`RequestedAmount`|Requested Amount|currency| | |18|2|
|`RequestedMonthlyPayment`|Requested Monthly Payment|currency| | |18|2|
|`RequestedTerm`|Requested Term|int|4| | | |
|`Stage`|Stage|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalBrandOwnedItemAmt`|Total Brand Owned Item Amount|currency| | |18|2|
|`TotalVendorOwnedItemAmt`|Total Vendor Owned Item Amount|currency| | |18|2|

## ApplicationFormProductFeed

Feed tracking for ApplicationFormProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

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
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## ApplicationFormProductHistory

History for tracked fields of ApplicationFormProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormProductId`|Application Form Product ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Application Form Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ApplicationFormProductShare

Sharing for ApplicationFormProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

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

