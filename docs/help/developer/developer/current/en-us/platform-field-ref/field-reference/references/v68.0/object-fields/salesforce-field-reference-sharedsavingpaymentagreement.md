---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96cbaa3b34a4de73cb8085b5de19603bca525c5f9f87ae76cdf0ee25fdbdb5b0
title: SharedSavingPaymentAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sharedsavingpaymentagreement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sharedsavingpaymentagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b030988a5199022f3e9372adc9fdddb71b93fd8080e42e567c9c46a7ccf806bc
products:
  - Salesforce Platform
---

# SharedSavingPaymentAgreement

Specifies the payment terms for contracts of Shared Saving Payment Agreement type. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SharedSavingPaymentAgreement in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenchmarkEndDateTime`|Benchmark End Date|datetime| | | | |
|`BenchmarkStartDateTime`|Benchmark Start Date|datetime| | | | |
|`BenchmarkedExpenditureAmount`|Benchmarked Expenditure Amount|currency| | |18|0|
|`ContractPaymentAgreementId`|ContractPaymentAgreement ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ForecastedExpenditureAmount`|Forecasted Expenditure Amount|currency| | |18|0|
|`Id`|Shared Saving Payment Agreement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LossPlanDescription`|Loss Plan Description|textarea| |32000| | |
|`Name`|Name|string| |255| | |
|`ProfitPlanDescription`|Profit Plan Description|textarea| |32000| | |
|`QualifyingProfitPercentage`|Qualifying Profit Percentage|percent| | |5|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## SharedSavingPaymentAgreementFeed

Feed tracking for SharedSavingPaymentAgreement.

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
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## SharedSavingPaymentAgreementHistory

History for tracked fields of SharedSavingPaymentAgreement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Shared Saving Payment Agreement History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SharedSavingPaymentAgreementId`|Shared Saving Payment Agreement ID|reference| |18| | |

