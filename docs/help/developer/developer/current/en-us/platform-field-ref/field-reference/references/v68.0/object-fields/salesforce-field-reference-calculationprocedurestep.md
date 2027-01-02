---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60237e3fccf1cbae93a47d852726e6394c3c1860fa0eb21f7734069c6b945c59
title: CalculationProcedureStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-calculationprocedurestep.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-calculationprocedurestep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61ec925c0988217155fa730f9b2b2627852f0654810f17c78129539640221666
products:
  - Salesforce Platform
---

# CalculationProcedureStep

Defines a step in an Expression Set. The label for this object is Expression Set Step. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CalculationProcedureStep](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_calculationprocedurestep.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CalculationMatrixId`|Decision Matrix ID|reference| |18| | |
|`CalculationMatrixType`|Decision Matrix Type|string| |255| | |
|`CalculationProcedure`|Expression Set|string| |255| | |
|`CalculationProcedureVersionId`|Calculation Procedure Version ID|reference| |18| | |
|`ConditionsConvertedText`|Conditions Converted Text|textarea| |131072| | |
|`ConditionsExpressionText`|Conditions Expression Text|textarea| |131072| | |
|`ConditionsUiFormattedText`|Conditions UI Formatted Text|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DecisionTableId`|Decision Table ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`FormulaConvertedText`|Formula Converted Text|textarea| |131072| | |
|`FormulaExpressionText`|Formula Expression Text|textarea| |131072| | |
|`FormulaUiFormattedText`|Formula UI Formatted Text|textarea| |131072| | |
|`Id`|Calculation Procedure Step ID|id| |18| | |
|`InputVariablesFormatText`|Input Variables Format Text|textarea| |131072| | |
|`IsConditionalStep`|Conditional Step|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsResultIncluded`|Result Included|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Namespace`|Namespace|string| |255| | |
|`OutputVariablesFormatText`|Output Variables Format Text|textarea| |131072| | |
|`OutputVariablesMappingText`|Output Variables Mapping Text|textarea| |131072| | |
|`ReferenceProcedureId`|Calculation Procedure ID|reference| |18| | |
|`ReturnMessageValueSet`|Return Message Value Set|textarea| |131072| | |
|`Stage`|Stage|picklist| |255| | |
|`StageStepSequence`|Stage Step Sequence|int|9| | | |
|`StepType`|Step Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CalculationProcedureStepFeed

Feed tracking for CalculationProcedureStep.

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

## CalculationProcedureStepHistory

History for tracked fields of CalculationProcedureStep.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CalculationProcedureStepId`|Calculation Procedure Step ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Calculation Procedure Step History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

