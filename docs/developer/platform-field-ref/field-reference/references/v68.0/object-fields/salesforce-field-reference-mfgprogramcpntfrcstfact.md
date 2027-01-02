---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07b93c52a8a92f21711f8eb8623ae10739456b3c8c548510fa708fbdb03ab5d3
title: MfgProgramCpntFrcstFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mfgprogramcpntfrcstfact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mfgprogramcpntfrcstfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4829bb9d78ff50670cbcf14f5d900a5cc41bdd87642fb6251f3ac0c4173d5fbc
products:
  - Salesforce Platform
---

# MfgProgramCpntFrcstFact

Represents information about the generated manufacturing program component forecast records.

For more information, see MfgProgramCpntFrcstFact in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedForecastedQuantity`|Adjusted Forecasted Quantity|double| | |18|0|
|`AdjustedForecastedRevenue`|Adjusted Forecasted Revenue|currency| | |18|0|
|`AdvAcctForecastSetUseId`|Advanced Account Forecast Set Use ID|reference| |18| | |
|`CostUnitOfMeasurementId`|Unit of Measure ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpectedProfitPerUnit`|Expected Profit Per Unit|currency| | |18|0|
|`ExpectedProfitPercent`|Expected Profit Percent|percent| | |3|0|
|`ExternalReferenceNumber`|External Reference Number|string| |50| | |
|`ForecastedQuantity`|Forecasted Quantity|double| | |18|0|
|`ForecastedRevenue`|Forecasted Revenue|currency| | |18|0|
|`Id`|Manufacturing Program Component Forecast ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ManufacturingProgramId`|Manufacturing Program ID|reference| |18| | |
|`Name`|Manufacturing Program Component Forecast Fact Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`PeriodStartDate`|Period Start Date|date| | | | |
|`ProductComponentId`|Product ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductionLocationId`|Location ID|reference| |18| | |
|`ProductionModelId`|Product ID|reference| |18| | |
|`SellingPricePerUnit`|Selling Price Per Unit|currency| | |18|0|
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCostPerUnit`|Total Cost|currency| | |18|0|
|`TotalFixedCostPerUnit`|Total Fixed Cost Per Unit|double| | |18|0|
|`VariableCostPerUnit`|Variable Cost Per Unit|currency| | |18|0|

## MfgProgramCpntFrcstFactFeed

Feed tracking for MfgProgramCpntFrcstFact.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## MfgProgramCpntFrcstFactHistory

History for tracked fields of MfgProgramCpntFrcstFact.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Manufacturing Program Component Forecast Fact History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MfgProgramCpntFrcstFactId`|Manufacturing Program Component Forecast ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MfgProgramCpntFrcstFactShare

Sharing for MfgProgramCpntFrcstFact.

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

