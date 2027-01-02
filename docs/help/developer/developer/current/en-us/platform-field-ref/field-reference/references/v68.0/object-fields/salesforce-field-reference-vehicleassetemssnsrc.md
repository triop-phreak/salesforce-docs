---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbad5ca88622d4b76421898918ae69991b1981b018d34002df26162038cb4c77
title: VehicleAssetEmssnSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-vehicleassetemssnsrc.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-vehicleassetemssnsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c87d7eb14e19b2739b45781574e35640e3c49ddbde8d8c1f60ef6e3f88a847d0
products:
  - Salesforce Platform
---

# VehicleAssetEmssnSrc

Represents assets that are mobile in nature, use energy that can be recorded, and are the source of greenhouse gas emissions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see VehicleAssetEmssnSrc in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessRegion`|Business Region|picklist| |40| | |
|`City`|City|string| |255| | |
|`Country`|Country|picklist| |255| | |
|`CrbnEmssnScopeAlloc`|Carbon Emissions Scope Allocation|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`FleetVehicleType`|Fleet Vehicle Type|picklist| |255| | |
|`Id`|Vehicle Asset Emissions Source ID|id| |18| | |
|`IsCompanyOwnedAsset`|Company-Owned Asset|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeaseExpirationDate`|Lease Expiration Date|date| | | | |
|`LeaseIdentifier`|Lease ID|string| |100| | |
|`Name`|Name|string| |255| | |
|`OtherEmssnFctrId`|Other Emissions Factor Set ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentEmissionSourceId`|Vehicle Asset Emissions Source ID|reference| |18| | |
|`PostalCode`|Postal Code|string| |20| | |
|`State`|State|string| |128| | |
|`StreetAddress`|Street Address|string| |255| | |
|`StreetAddress2`|Street Address 2|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VehicleIdentifier`|Vehicle ID|string| |255| | |
|`VehicleType`|Vehicle Type|picklist| |40| | |

## VehicleAssetEmssnSrcFeed

Feed tracking for VehicleAssetEmssnSrc.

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

## VehicleAssetEmssnSrcHistory

History for tracked fields of VehicleAssetEmssnSrc.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Vehicle Asset Emissions Source History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`VehicleAssetEmssnSrcId`|Vehicle Asset Emissions Source ID|reference| |18| | |

## VehicleAssetEmssnSrcShare

Sharing for VehicleAssetEmssnSrc.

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

