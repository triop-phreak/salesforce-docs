---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e89d09faa9d48b6c5297cca2c19d2ff4897d2f1593a6dfd43569e3095ae7982
title: PartyFinancialAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyfinancialasset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyfinancialasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 083e4eacb6cd3a56a6a8bc9be10b766c9e71b2b48887d3a06d1b170fc80d146f
products:
  - Salesforce Platform
---

# PartyFinancialAsset

Represents the financial asset owned by an individual or account. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyFinancialAsset in the *Automotive Cloud Developer Guide*, *Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicantId`|Applicant ID|reference| |18| | |
|`ApprovedRecordId`|Party Financial Asset ID|reference| |18| | |
|`AssetId`|Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeclarationDateTime`|Declaration Date Time|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|Party Financial Asset ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLienExisting`|Is Lien Existing|boolean| | | | |
|`IsReadOnly`|Is Read Only|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MakeName`|Make Name|string| |40| | |
|`ModelName`|Model Name|string| |40| | |
|`ModelYear`|Model Year|string| |40| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`OwnershipEndDateTime`|Ownership End Date Time|datetime| | | | |
|`OwnershipPercent`|Ownership Percent|percent| | |6|3|
|`OwnershipStartDateTime`|Ownership Start Date Time|datetime| | | | |
|`OwnershipType`|Ownership Type|picklist| |40| | |
|`PartyId`|Party ID|reference| |18| | |
|`PayoffDueAmount`|Payoff Due Amount|currency| | |18|2|
|`PledgeAmount`|Pledge Amount|currency| | |18|2|
|`PurchaseAmount`|Purchase Amount|currency| | |18|2|
|`SerialNumber`|Serial Number|string| |40| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |
|`UsageType`|Usage Type|picklist| |255| | |
|`ValuationAmount`|Valuation Amount|currency| | |18|2|
|`ValuationDateTime`|Valuation Date Time|datetime| | | | |
|`VerificationDate`|Verification Date|date| | | | |
|`VerificationStatus`|Verification Status|picklist| |40| | |
|`VerifiedById`|User ID|reference| |18| | |

## PartyFinancialAssetFeed

Feed tracking for PartyFinancialAsset.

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

## PartyFinancialAssetHistory

History for tracked fields of PartyFinancialAsset.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Financial Asset History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyFinancialAssetId`|Party Financial Asset ID|reference| |18| | |

## PartyFinancialAssetShare

Sharing for PartyFinancialAsset.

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

