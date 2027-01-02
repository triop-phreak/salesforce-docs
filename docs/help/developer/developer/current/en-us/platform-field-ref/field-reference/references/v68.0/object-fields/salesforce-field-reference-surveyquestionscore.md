---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 145a6837e5db6e717090e27a4513fb7448112cf909840edbef7aa5442f7e7904
title: SurveyQuestionScore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyquestionscore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyquestionscore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f206d21736c6f965b72c60f0b7bc2ba44aa9d5309b3f6e124868f950eb7b90a3
products:
  - Salesforce Platform
---

# SurveyQuestionScore

Represents the aggregate of responses for the following question types: date, multiple choice, picklist, radio, ranking, rating, scoring, slider, and Net Promoter Score® (NPS®).

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyQuestionScore](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestionscore.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CumulativeScore`|Cumulative Score|double| | |18|0|
|`DateResponse`|Date Response|date| | | | |
|`Id`|Question Score ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`QuestionChoiceId`|Survey Question Choice ID|reference| |18| | |
|`QuestionDeveloperName`|Question Developer Name|string| |255| | |
|`QuestionId`|Survey Question ID|reference| |18| | |
|`QuestionName`|Question Name|textarea| |4000| | |
|`QuestionSkippedCount`|Question Skipped Count|int|9| | | |
|`ResponseCount`|Response Count|int|9| | | |
|`ResponseValue`|Response Value|double| | |18|0|
|`Score`|Score|double| | |18|0|
|`ScoreType`|Question Score Type|picklist| |255| | |
|`SurveyId`|Survey ID|reference| |18| | |
|`SurveyInvitationId`|Survey Invitation ID|reference| |18| | |
|`SurveyVersionId`|Survey Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

