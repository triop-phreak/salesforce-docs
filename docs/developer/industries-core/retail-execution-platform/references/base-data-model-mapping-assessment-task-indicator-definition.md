---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3abeeae3c6aebf2c91b41d67ffb7c9adbfe2260c7301f34d3546193e1fc71a61
title: Assessment Task Indicator Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assessment-task-indicator-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task-indicator-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72f48a9f178379098e835c8b02494ad3f817f3212bee79146891a13f967c802e
products:
  - Consumer Goods
---
# Assessment Task Indicator Definition

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssessmentIndDefinitionId`|References the question or Key Performance Indicator that the job list contains. The system also keeps it with the visit Key Performance Indicator result.|Yes|
|`AssessmentTaskDefinitionId`|References the job list definition that the question belongs to.|Yes|
|`DisplayOrder`|Stores the order in which questions appear within a job or group.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AsmtAssociationType`|Stores what happens after the sales representative answers the question successfully: the system validates it in the current visit, detaches it for the next visit, or does nothing.||
|`ConditionAsmtIndDefId`|References the parent question whose answer decides whether the system shows this question.||
|`ConditionComparisonOperator`|Stores whether the system shows the question when the parent answer equals or differs from the condition value.||
|`ConditionalAnswerDateTime`|Stores the condition answer to compare against when the parent question is a date and time.||
|`ConditionalAnswerDecimal`|Stores the condition answer to compare against when the parent question is a decimal or percentage.||
|`ConditionalAnswerNumber`|Stores the condition answer to compare against when the parent question is a number.||
|`ConditionalAnswerString`|Stores the condition answer to compare against when the parent question is text, a picklist, or a multi-select.||
|`HasCondAnswerBoolean`|Stores the condition answer to compare against when the parent question is yes or no.||
|`HasScoreAnswerBoolean`|Stores the yes or no answer that earns the score.||
|`IsExcluded`|Excludes the question. The visit does not show or evaluate excluded questions.||
|`IsMandatory`|Requires the sales representative to answer the question. The question shows a mandatory marker.||
|`IsScoreRelevant`|Indicates whether the question counts toward the score calculation.||
|`PresetType`|Prefills the answer from the previous visit when set to last value.||
|`Score`|Stores the points that the question contributes to the score.||
|`ScoreAnswerDateTime`|Stores the date and time answer that earns the score.||
|`ScoreAnswerDecimal`|Stores the decimal or percentage answer that earns the score.||
|`ScoreAnswerNumber`|Stores the number answer that earns the score.||
|`ScoreAnswerString`|Stores the text, picklist, or multi-select answer that earns the score.||
|`ShouldSavePresetValue`|Indicates whether the system saves the preset value along with the visit.||
