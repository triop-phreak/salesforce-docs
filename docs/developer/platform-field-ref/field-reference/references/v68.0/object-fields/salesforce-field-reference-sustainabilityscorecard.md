---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e03d50b7fddbf2c70089d759c7add8827cace1c203c3040bca204b6857b590d9
title: SustainabilityScorecard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sustainabilityscorecard.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sustainabilityscorecard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b596c935f332df2646d9bf8b4e7dcd585e55dbef0d1d65fdf7a0de8da4f30fb7
products:
  - Salesforce Platform
---

# SustainabilityScorecard

Represents information about the annual sustainability scorecard of third-party organizations whose data is used to calculate scope 3 emissions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SustainabilityScorecard in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllocationStatus`|Allocation Status|picklist| |255| | |
|`CompanyAnnualExpenditure`|Total Spent Amount|double| | |18|2|
|`CompanyAnnualExpenditureEmssn`|Annual Spend Based Scope 3 Emissions|double| | |18|2|
|`CompanyEmissionsAllocationPct`|Company Emissions Allocation Percentage|percent| | |3|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`EmissionAllocationType`|Supplier-Provided Emissions Type|picklist| |255| | |
|`EndDate`|End Date|date| | | | |
|`FinalScorecardEmissions`|Final Scorecard Emissions|double| | |18|2|
|`Id`|Sustainability Scorecard ID|id| |18| | |
|`IsCurrentSupplierScorecard`|Current Supplier Scorecard|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PercentageBasedEmissions`|Percentage Based Emissions|double| | |18|2|
|`ReportingDueDate`|Reporting Due Date|date| | | | |
|`ScienceBasedTargetStatus`|Science Based Target Status|picklist| |40| | |
|`Scope1Emissions`|Scope 1 Emissions (tCO2e)|double| | |18|2|
|`Scope2LocationBasedEmissions`|Scope 2 Location-Based Emissions (tCO2e)|double| | |18|2|
|`Scope2MarkedBasedEmissions`|Scope 2 Market-Based Emissions (tCO2e)|double| | |18|2|
|`Scope3Emissions`|Scope 3 Emissions (tCO2e)|double| | |18|2|
|`Scope3EmssnCalculationMeasure`|Scope 3 Emissions Calculation Measure|picklist| |255| | |
|`ScopestoIncludeinCalc`|Scopes to Include in Calculation|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`SupplierAnnualRevenue`|Supplier Annual Revenue|double| | |18|2|
|`SupplierAnnualRevenueEmissions`|Supplier Annual Revenue Emissions|double| | |18|2|
|`SupplierClassification`|Supplier Classification|picklist| |40| | |
|`SupplierContactId`|Contact ID|reference| |18| | |
|`SupplierEmssnRdctnCmtType`|Supplier Emissions Reduction Commitment Type|picklist| |40| | |
|`SupplierId`|Supplier ID|reference| |18| | |
|`SupplierProvidedEmissions`|Supplier Provided Emissions|double| | |18|2|
|`SupplierReportingScope`|Supplier Reporting Scope|picklist| |40| | |
|`SupplierTier`|Supplier Tier|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## SustainabilityScorecardFeed

Feed tracking for SustainabilityScorecard.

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

## SustainabilityScorecardHistory

History for tracked fields of SustainabilityScorecard.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Sustainability Scorecard History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SustainabilityScorecardId`|Sustainability Scorecard ID|reference| |18| | |

## SustainabilityScorecardShare

Sharing for SustainabilityScorecard.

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

