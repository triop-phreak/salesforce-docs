---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 239a400fe5d33a6681c981d1b32159ce5d2dc202eb7f37a7f77c5177861c784d
title: TaxDisclosureSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taxdisclosuresummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taxdisclosuresummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2cb90198db26a6a58b9e74bd9aea6a8933d83ae70bdf29e0cd83e34914f87e7
products:
  - Salesforce Platform
---

# TaxDisclosureSummary

Represents statistics about the disclosure of business entity information to all tax jurisdictions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see TaxDisclosureSummary in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomerTaxCollected`|Customer Tax Collected|currency| | |14|2|
|`Description`|Description|textarea| |32000| | |
|`DisclosedBy`|Disclosed By|string| |255| | |
|`DisclsReportingPeriodId`|Disclosure Reporting Period ID|reference| |18| | |
|`EmployeeCount`|Employee Count|double| | |10|0|
|`EmployeeTaxWithheld`|Employee Tax Withheld|currency| | |14|2|
|`EmployeeTotalIncome`|Employee Total Income|currency| | |14|2|
|`Id`|Tax Disclosure Summary ID|id| |18| | |
|`IncomeTaxAccrued`|Income Tax Accrued|currency| | |14|2|
|`IncomeTaxPaid`|Income Tax Paid|currency| | |14|2|
|`IndustryTaxDue`|Industry Tax Due|currency| | |14|2|
|`IntraCompanyDebt`|Intra Company Debt|currency| | |14|2|
|`IntraGroupTrxnRev`|Intra-Group Transaction Revenue|currency| | |14|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrimaryActivity`|Primary Activity|textarea| |4000| | |
|`ProfitLossBeforeTax`|Profit Loss Before Tax|currency| | |14|2|
|`SubsidiaryAccountId`|Account ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TangibleAssetValue`|Tangible Asset Value|currency| | |14|2|
|`TaxJurisdiction`|Tax Jurisdiction|string| |255| | |
|`ThirdPartySalesRevenue`|Third Party Sales Revenue|currency| | |14|2|
|`UncertainTaxPositionVal`|Uncertain Tax Position Value|currency| | |14|2|

## TaxDisclosureSummaryFeed

Feed tracking for TaxDisclosureSummary.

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

## TaxDisclosureSummaryHistory

History for tracked fields of TaxDisclosureSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Tax Disclosure Summary History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`TaxDisclosureSummaryId`|Tax Disclosure Summary ID|reference| |18| | |

## TaxDisclosureSummaryShare

Sharing for TaxDisclosureSummary.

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

