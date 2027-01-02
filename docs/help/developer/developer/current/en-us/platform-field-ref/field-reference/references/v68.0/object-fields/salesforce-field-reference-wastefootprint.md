---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b06661c3a6a7014d0d62763c1b8611f9686c1df51fb20e2664ad1614e19a835d
title: WasteFootprint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-wastefootprint.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-wastefootprint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0608d56b5afdc5035a48c5dc2082ba1b811c3442e6bbf43a35d8e80315f5e179
products:
  - Salesforce Platform
---

# WasteFootprint

Represents the volume of aggregated waste and carbon emissions from waste generated either as part of operations or during the end- of- life of a product.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see WasteFootprint in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnnualEmssnInventoryId`|Annual Emissions Inventory ID|reference| |18| | |
|`AuditApprovalStatus`|Audit Approval Status|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`EndDate`|End Date|date| | | | |
|`FootprintStage`|Footprint Stage|picklist| |40| | |
|`GeneratedWasteDetailRecordCnt`|Generated Waste Detail Record Count|double| | |16|0|
|`Id`|Waste Footprint ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReportingDate`|Reporting Date|date| | | | |
|`ReportingYear`|Reporting Year|picklist| |255| | |
|`Scope1EmissionsInTco2e`|Scope 1 Emissions (tCO2e)|double| | |18|2|
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |
|`Scp3DnstrmEndLifeSoldPrdct`|Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)|double| | |18|2|
|`Scp3UpstrmWstGenInOper`|Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)|double| | |18|2|
|`StartDate`|Start Date|date| | | | |
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`SuplScope1EmissionsInTco2e`|Supplemental Scope 1 Emissions (tCO2e)|double| | |18|5|
|`SuplScp3DnstrmEndLifeSoldPrdct`|Supplemental Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e)|double| | |18|5|
|`SuplScp3UpstrmWstGenInOper`|Supplemental Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e)|double| | |18|5|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalWasteQuantityinTonnes`|Total Waste Quantity in Tonnes|double| | |18|5|

## WasteFootprintFeed

Feed tracking for WasteFootprint.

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

## WasteFootprintHistory

History for tracked fields of WasteFootprint.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Waste Footprint History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WasteFootprintId`|Waste Footprint ID|reference| |18| | |

## WasteFootprintShare

Sharing for WasteFootprint.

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

