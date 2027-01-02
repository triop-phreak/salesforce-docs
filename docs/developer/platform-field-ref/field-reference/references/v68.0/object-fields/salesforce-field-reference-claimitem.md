---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b0d2489973a7f647d452ce1f78a2bc31408f353480281e76a8e96b70e615720
title: ClaimItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-claimitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-claimitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53d0a4d813f96c6a0746451485b4b3837b5467db5fae7f76d8e1ab93a562b442
products:
  - Salesforce Platform
---

# ClaimItem

Represents claim items (such as collision damage, roadside assistance, rental care) and their coverage details.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ClaimItem in the *Automotive Cloud Developer Guide*, *Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`AssetUsageUnitOfMeasure`|Asset Usage Unit of Measure|picklist| |40| | |
|`AssetUsageValue`|Asset Usage Value|int|9| | | |
|`Category`|Category|picklist| |40| | |
|`ClaimId`|Claim ID|reference| |18| | |
|`ClaimInstanceIdentifier`|Claim Instance Identifier|string| |255| | |
|`ClaimParticipantId`|Claim Participant ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentAddress`|Current Address|address| | | | |
|`CurrentCity`|Current City|string| |40| | |
|`CurrentCountry`|Current Country|string| |80| | |
|`CurrentGeocodeAccuracy`|Current Geocode Accuracy|picklist| |40| | |
|`CurrentLatitude`|Current Latitude|double| | |18|15|
|`CurrentLongitude`|Current Longitude|double| | |18|15|
|`CurrentPostalCode`|Current Postal Code|string| |20| | |
|`CurrentState`|Current State|string| |80| | |
|`CurrentStreet`|Current Street|textarea| |255| | |
|`Description`|Description|textarea| |32000| | |
|`FaultDate`|Fault Date|datetime| | | | |
|`Id`|Claim Item ID|id| |18| | |
|`InsurancePolicyAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`RepairDate`|Repair Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ClaimItemFeed

Feed tracking for ClaimItem.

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

## ClaimItemHistory

History for tracked fields of ClaimItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClaimItemId`|Claim Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Claim Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

