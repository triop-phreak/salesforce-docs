---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0409c623b87c3ee0b43cdd07d3dbdb8b36208af1019e7d9cf686fc2c8b074ae9
title: StnryAssetEnvrSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-stnryassetenvrsrc.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-stnryassetenvrsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff2b20641d546f0cc9e990cf8fa42ca842a741f5347242c509e008b5934bf461
products:
  - Salesforce Platform
---

# StnryAssetEnvrSrc

Represents assets that are stationary in nature, use energy that can be recorded, and are the source of greenhouse gas emissions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see StnryAssetEnvrSrc in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessRegion`|Business Region|picklist| |40| | |
|`City`|City|string| |255| | |
|`Country`|Country|picklist| |255| | |
|`CrbnEmssnScopeAllocId`|Carbon Emissions Scope Allocation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`ElectricityEmssnFctrId`|Electricity Emissions Factor Set ID|reference| |18| | |
|`EnvironmentalRiskId`|Environmental Risk ID|reference| |18| | |
|`Id`|Stationary Asset Environmental Source ID|id| |18| | |
|`IsCompanyOwnedAsset`|Company-Owned Asset|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLeedCertified`|LEED Certified|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeaseExpirationDate`|Lease Expiration Date|date| | | | |
|`LeaseIdentifier`|Lease ID|string| |100| | |
|`Name`|Name|string| |255| | |
|`OccupiedFloorArea`|Occupied Floor Area|double| | |18|0|
|`OccupiedFloorAreaUnit`|Occupied Floor Area Unit|picklist| |255| | |
|`OtherEmssnFctrId`|Other Emissions Factor Set ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentEnvironmentalSourceId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`PostalCode`|Postal Code|string| |20| | |
|`PremiseIdentifier`|Premise ID|string| |255| | |
|`RefrigerantEmssnFctrId`|Refrigerant Emissions Factor ID|reference| |18| | |
|`RegionalBldgEnergyIntensityId`|Building Energy Intensity ID|reference| |18| | |
|`State`|State|string| |128| | |
|`StationaryAssetIdentifier`|Stationary Asset ID|string| |255| | |
|`StationaryAssetType`|Stationary Asset Type|picklist| |40| | |
|`StreetAddress`|Street Address|string| |255| | |
|`StreetAddress2`|Street Address 2|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalFloorArea`|Total Floor Area|double| | |18|0|
|`TotalFloorAreaUnit`|Total Floor Area Unit|picklist| |255| | |

## StnryAssetEnvrSrcFeed

Feed tracking for StnryAssetEnvrSrc.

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

## StnryAssetEnvrSrcHistory

History for tracked fields of StnryAssetEnvrSrc.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Stationary Asset Environmental Source History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |

## StnryAssetEnvrSrcShare

Sharing for StnryAssetEnvrSrc.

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

