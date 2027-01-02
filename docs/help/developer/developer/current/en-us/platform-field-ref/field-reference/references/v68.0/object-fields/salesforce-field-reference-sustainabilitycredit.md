---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c5b59c3e5309571a67bdc9cc16d4c71635a4d8abfdfeff52fc75eeba80344e5
title: SustainabilityCredit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sustainabilitycredit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sustainabilitycredit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33999efc7fa42eaf587d6b7da68562b19e500aaa1d5a9b2a474bece523d33af1
products:
  - Salesforce Platform
---

# SustainabilityCredit

Represents information about the sustainability credits that are a part of a sustainability purchase.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SustainabilityCredit in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CostPerUnit`|Cost Per Unit|currency| | |18|0|
|`CrbnCreditProjectId`|Carbon Credit Project ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditsAllocated`|Credits Allocated|double| | |18|2|
|`CreditsAvailable`|Credits Available|double| | |18|2|
|`CreditsIssueDate`|Credits Issue Date|date| | | | |
|`CreditsPurchased`|Credits Purchased|double| | |18|0|
|`CreditsRetiredDate`|Credits Retired Date|date| | | | |
|`CreditsUnit`|Credits Unit|picklist| |255| | |
|`Description`|Description|string| |255| | |
|`ExternalIdentifier`|External Identifier|string| |80| | |
|`Id`|Sustainability Credit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PurchaseDate`|Purchase Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`SupplierId`|Supplier ID|reference| |18| | |
|`SustainabilityPurchaseId`|Sustainability Purchase ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCost`|Total Spend|currency| | |18|0|
|`VintageYear`|Vintage Year|string| |80| | |

## SustainabilityCreditFeed

Feed tracking for SustainabilityCredit.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## SustainabilityCreditHistory

History for tracked fields of SustainabilityCredit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Sustainability Credit History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SustainabilityCreditId`|Sustainability Credit ID|reference| |18| | |

## SustainabilityCreditShare

Sharing for SustainabilityCredit.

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

