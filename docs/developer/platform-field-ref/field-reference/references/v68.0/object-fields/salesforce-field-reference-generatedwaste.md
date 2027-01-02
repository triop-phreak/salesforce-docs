---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38faf0fba5f7b2a9c98fde28781c6d8525d1cc77bea301513d10e8525c002e52
title: GeneratedWaste
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-generatedwaste.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-generatedwaste.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d19ea91f5b219192093f6f495408b8da0d7687d524ec122fdaa9c4fd13efdc2
products:
  - Salesforce Platform
---

# GeneratedWaste

Represents the information on the waste generated in operations, the waste generated while treating end-of-life products that were sold, and so on.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GeneratedWaste in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DisposalSiteType`|Disposal Site Type|picklist| |255| | |
|`DisposalType`|Disposal Type|picklist| |40| | |
|`DisposedWasteQuantity`|Disposed Waste Quantity|double| | |18|5|
|`DisposedWasteQuantityUnit`|Disposed Waste Quantity Unit|picklist| |255| | |
|`DisposedWasteQuantityinTonnes`|Disposed Waste Quantity in Tonnes|double| | |18|5|
|`EndDate`|End Date|date| | | | |
|`Id`|Generated Waste ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHazardous`|Hazardous|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Scope1EmissionsInTco2e`|Scope 1 Emissions (tCO2e)|double| | |18|5|
|`Scope3CrbnFtprntId`|Scope 3 Carbon Footprint ID|reference| |18| | |
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |
|`Scp3DnstrmEndLifeSoldPrdct`|Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)|double| | |18|5|
|`Scp3UpstrmWstGenInOper`|Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)|double| | |18|5|
|`StartDate`|Start Date|date| | | | |
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`SuplScope1EmissionsInTco2e`|Supplemental Scope 1 Emissions (tCO2e)|double| | |18|5|
|`SuplScp3DnstrmEndLifeSoldPrdct`|Supplemental Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)|double| | |18|5|
|`SuplScp3UpstrmWstGenInOper`|Supplemental Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)|double| | |18|5|
|`SupplierId`|Supplier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WasteFootprintId`|Waste Footprint ID|reference| |18| | |
|`WasteType`|Waste Type|picklist| |40| | |
|`WstDispoEmssnFctrId`|Waste Disposal Emissions Factor ID|reference| |18| | |

## GeneratedWasteFeed

Feed tracking for GeneratedWaste.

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

## GeneratedWasteHistory

History for tracked fields of GeneratedWaste.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GeneratedWasteId`|Generated Waste ID|reference| |18| | |
|`Id`|Generated Waste History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## GeneratedWasteShare

Sharing for GeneratedWaste.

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

