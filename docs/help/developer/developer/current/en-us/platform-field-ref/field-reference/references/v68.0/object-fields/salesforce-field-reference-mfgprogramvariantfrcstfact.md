---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3bb83485a17bb00badeb7a24009603360f9ba3615009779c0f3e474fadee531
title: MfgProgramVariantFrcstFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mfgprogramvariantfrcstfact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mfgprogramvariantfrcstfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35251c894603be3a3d14c91f0def2e89ca15af0770dc7d4c1d3524e1310f444a
products:
  - Salesforce Platform
---

# MfgProgramVariantFrcstFact

Represents information about the generated manufacturing program product variant forecast records.

For more information, see MfgProgramVariantFrcstFact in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedForecastedQuantity`|Adjusted Forecasted Quantity|double| | |18|0|
|`AdvAcctForecastSetUseId`|Advanced Account Forecast Set Use ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalReferenceNumber`|External Reference Number|string| |50| | |
|`ForecastedQuantity`|Forecasted Quantity|double| | |18|0|
|`Id`|Manufacturing Program Variant Forecast Fact ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ManufacturingProgramId`|Manufacturing Program ID|reference| |18| | |
|`MarketSharePercent`|Market Share Percent|percent| | |3|0|
|`Name`|Manufacturing Program Variant Forecast Fact Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`PeriodStartDate`|Period Start Date|date| | | | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductionLocationId`|Location ID|reference| |18| | |
|`ProductionModelId`|Product ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MfgProgramVariantFrcstFactFeed

Feed tracking for MfgProgramVariantFrcstFact.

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

## MfgProgramVariantFrcstFactHistory

History for tracked fields of MfgProgramVariantFrcstFact.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Manufacturing Program Variant Forecast Fact History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MfgProgramVariantFrcstFactId`|Manufacturing Program Variant Forecast Fact ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MfgProgramVariantFrcstFactShare

Sharing for MfgProgramVariantFrcstFact.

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

