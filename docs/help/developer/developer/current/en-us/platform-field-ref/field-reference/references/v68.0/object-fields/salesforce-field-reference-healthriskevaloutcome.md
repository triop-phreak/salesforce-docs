---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec4301aeecf499ce02431de75b63bcc38d3f67420e494741ab7825b0d8f92632
title: HealthRiskEvalOutcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthriskevaloutcome.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthriskevaloutcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3520a7acd4237202cad7ea61cd5a0dac35db5fddae14118691206ea2b36e08ad
products:
  - Salesforce Platform
---

# HealthRiskEvalOutcome

Represents the outcome of a risk evaluation, such as the probability of disease occurrence. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HealthRiskEvalOutcome in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInformation`|Additional Information|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HealthRiskEvaluationId`|Health Risk Evaluation ID|reference| |18| | |
|`Id`|Health Risk Evaluation Outcome ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumRiskProbabilityValue`|Maximum Risk Probability Value|double| | |18|2|
|`MinimumRiskProbabilityValue`|Minimum Risk Probability Value|double| | |18|2|
|`Name`|Name|string| |255| | |
|`RiskCodeSetValueId`|Risk Code Set Value ID|reference| |18| | |
|`RiskEndDateTime`|Risk End Date|datetime| | | | |
|`RiskNumericValue`|Risk Numeric Value|double| | |18|1|
|`RiskOutcomeCodeId`|Risk Outcome Code ID|reference| |18| | |
|`RiskRangeMaximumValue`|Risk Range Maximum Value|double| | |18|2|
|`RiskRangeMinimumValue`|Risk Range Minimum Value|double| | |18|2|
|`RiskRangeUomId`|Risk Range Unit of Measure ID|reference| |18| | |
|`RiskStartDateTime`|Risk Start Date|datetime| | | | |
|`RiskValueType`|Risk Value Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## HealthRiskEvalOutcomeFeed

Feed tracking for HealthRiskEvalOutcome.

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

## HealthRiskEvalOutcomeHistory

History for tracked fields of HealthRiskEvalOutcome.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthRiskEvalOutcomeId`|Health Risk Evaluation Outcome ID|reference| |18| | |
|`Id`|Health Risk Evaluation Outcome History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

