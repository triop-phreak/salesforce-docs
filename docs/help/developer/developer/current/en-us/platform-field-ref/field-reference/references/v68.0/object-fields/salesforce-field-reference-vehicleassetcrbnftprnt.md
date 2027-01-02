---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a04c00e436128a3831dd7130d50f7ae8fb5469e333b04948992a955bb72c770c
title: VehicleAssetCrbnFtprnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-vehicleassetcrbnftprnt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-vehicleassetcrbnftprnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 703e48f1d5a3046d807bc95672ca2cc720b7efa0ddc27b2a852d4b566fc963ad
products:
  - Salesforce Platform
---

# VehicleAssetCrbnFtprnt

Represents the total carbon emissions from vehicles. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e).

This guide only lists certain information for each object. For more information, including descriptions of the fields, see VehicleAssetCrbnFtprnt in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnnualEmssnInventoryId`|Annual Emissions Inventory ID|reference| |18| | |
|`AuditApprovalStatus`|Audit Approval Status|picklist| |40| | |
|`CarbonInventoryRecordCount`|Carbon Inventory Record Count|double| | |16|0|
|`Ch4EmissionsInKg`|CH4 Emissions (kg)|double| | |16|6|
|`Co2EmissionsInKg`|CO2 Emissions (kg)|double| | |16|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDate`|End Date|date| | | | |
|`FootprintStage`|Footprint Stage|picklist| |40| | |
|`Id`|Vehicle Asset Carbon Footprint ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`N2oEmissionsInKg`|N2O Emissions (kg)|double| | |16|6|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReportingDate`|Reporting Date|date| | | | |
|`ReportingYear`|Reporting Year|picklist| |255| | |
|`Scp3EmssnBusTravl`|Scope 3 Emissions from Business Travel (tCO2e)|double| | |15|2|
|`Scp3EmssnDnstrmTrnspDstr`|Scope 3 Emissions from Downstream Transportation and Distribution (tCO2e)|double| | |15|2|
|`Scp3EmssnEmpComut`|Scope 3 Emissions from Employee Commute (tCO2e)|double| | |15|2|
|`Scp3EmssnUpstrmTrnspDstr`|Scope 3 Emissions from Upstream Transportation and Distribution (tCO2e)|double| | |15|2|
|`Scp3UncategorizedEmssn`|Scope 3 Uncategorized Emissions (tCO2e)|double| | |18|2|
|`StartDate`|Start Date|date| | | | |
|`SuplScope1Emissions`|Supplemental Scope 1 Emissions (tCO2e)|double| | |18|4|
|`SuplScope2LocationBasedEmssn`|Supplemental Scope 2 Location-Based Emissions|double| | |18|5|
|`SuplScope2MarketBasedEmssn`|Supplemental Scope 2 Market-Based Emissions|double| | |18|5|
|`SuplScope3DnstrmEmissions`|Supplemental Scope 3 Downstream Emissions|double| | |18|5|
|`SuplScope3UpstrmEmissions`|Supplemental Scope 3 Upstream Emissions|double| | |18|5|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotFuelCnsmpInGallons`|Total Fuel Consumption (Gallons)|double| | |18|2|
|`TotFuelCnsmpInLiters`|Total Fuel Consumption (Liters)|double| | |18|2|
|`TotScope1EmissionsInTco2e`|Total Scope 1 Emissions (tCO2e)|double| | |18|2|
|`TotScope2LocBasedEmissions`|Total Scope 2 Location-Based Emissions|double| | |18|2|
|`TotScope2MktBasedEmissions`|Total Scope 2 Market-based Emissions|double| | |18|2|
|`TotalScp3DnstrmEmissions`|Total Scope 3 Downstream Emissions (tCO2e)|double| | |18|2|
|`TotalScp3UpstrmEmissions`|Total Scope 3 Upstream Emissions (tCO2e)|double| | |18|2|
|`VehicleAssetEmssnSrcId`|Vehicle Asset Emissions Source ID|reference| |18| | |
|`VehicleType`|Vehicle Type|picklist| |40| | |

## VehicleAssetCrbnFtprntFeed

Feed tracking for VehicleAssetCrbnFtprnt.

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

## VehicleAssetCrbnFtprntHistory

History for tracked fields of VehicleAssetCrbnFtprnt.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Vehicle Asset Carbon Footprint History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`VehicleAssetCrbnFtprntId`|Vehicle Asset Carbon Footprint ID|reference| |18| | |

## VehicleAssetCrbnFtprntShare

Sharing for VehicleAssetCrbnFtprnt.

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

