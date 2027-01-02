---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea57c5c5e7bd64eb19feee6def73addb65f691836f5cfbb6eda72dfb64cb4305
title: Scope3PcmtSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-scope3pcmtsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-scope3pcmtsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16ab21fffc32ec8f4064ee2501b3d3c3e33a83a52f9834e1cda981518bea348d
products:
  - Salesforce Platform
---

# Scope3PcmtSummary

Represents the amount that the organization spends for an individual procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emission factor from an associated Procurement Emission Factor Item record.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Scope3PcmtSummary in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CalendarYear`|Calendar Year|picklist| |255| | |
|`CarbonFootprintReportDate`|Carbon Footprint Report Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyCode`|Currency Code|picklist| |255| | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Scope 3 Procurement Summary ID|id| |18| | |
|`InflationRate`|Inflation Rate|percent| | |16|4|
|`InflationRateCalculated`|Current Inflation Rate|percent| | |16|4|
|`InflationRateOverride`|Inflation Rate Override|percent| | |16|4|
|`IsComplete`|Complete|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PcmtEmssnFctrId`|Procurement Emissions Factor Set ID|reference| |18| | |
|`Scope3CrbnFtprntId`|Scope 3 Carbon Footprint ID|reference| |18| | |
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |
|`Scp3EmssnBusinessTravel`|Scope 3 Emissions from Business Travel (tCO2e)|double| | |18|5|
|`Scp3EmssnCapitalGood`|Scope 3 Emissions from Capital Goods (tCO2e)|double| | |18|5|
|`Scp3EmssnDnstrmLeasedAsset`|Scope 3 Emissions from Downstream Leased Asset (tCO2e)|double| | |18|5|
|`Scp3EmssnDnstrmTrnspDistr`|Scope 3 Emissions from Downstream Transportation Distribution (tCO2e)|double| | |18|5|
|`Scp3EmssnEndLifeSoldProdt`|Scope 3 Emissions from End-Life Treatment of Sold Product (tCO2e)|double| | |18|5|
|`Scp3EmssnFranchise`|Scope 3 Emissions from Franchise (tCO2e)|double| | |18|5|
|`Scp3EmssnFuelEnergyActivity`|Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)|double| | |18|5|
|`Scp3EmssnInvestment`|Scope 3 Emissions from Investment (tCO2e)|double| | |18|5|
|`Scp3EmssnProcSoldProduct`|Scope 3 Emissions from Processing Sold Product (tCO2e)|double| | |18|5|
|`Scp3EmssnPurchGoodsService`|Scope 3 Emissions from Purchased Goods Services (tCO2e)|double| | |18|5|
|`Scp3EmssnUpstrmLeasedAsset`|Scope 3 Emissions from Upstream Leased Asset (tCO2e)|double| | |18|5|
|`Scp3EmssnUpstrmTrnspDistr`|Scope 3 Emissions from Upstream Transportation Distribution (tCO2e)|double| | |18|5|
|`Scp3EmssnUseOfSoldProduct`|Scope 3 Emissions from Use of Sold Product (tCO2e)|double| | |18|5|
|`Scp3UncatgEmissions`|Scope 3 Uncategorized Emissions (tCO2e)|double| | |18|5|
|`Scp3WasteGenInOper`|Scope 3 Emissions from Waste Generated in Operations (tCO2e)|double| | |18|5|
|`ScpEmssnEmployeeCommuting`|Scope 3 Emissions from Employee Commuting (tCO2e)|double| | |18|5|
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalScp3DnstrmEmissions`|Total Scope 3 Downstream Emissions (tCO2e)|double| | |18|5|
|`TotalScp3Emissions`|Total Scope 3 Emissions (tCO2e)|double| | |18|5|
|`TotalScp3UpstrmEmissions`|Total Scope 3 Upstream Emissions (tCO2e)|double| | |18|5|
|`TotalSpentAmount`|Total Spent Amount|double| | |18|5|

## Scope3PcmtSummaryFeed

Feed tracking for Scope3PcmtSummary.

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

## Scope3PcmtSummaryHistory

History for tracked fields of Scope3PcmtSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Scope 3 Procurement Summary History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`Scope3PcmtSummaryId`|Scope 3 Procurement Summary ID|reference| |18| | |

## Scope3PcmtSummaryShare

Sharing for Scope3PcmtSummary.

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

