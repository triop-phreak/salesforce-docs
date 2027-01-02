---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f8d09a8e657c87db009b31344461bb3463d18cf0a58ab4fcb215a6df1ce3b47
title: SurveyQuestionResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyquestionresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyquestionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a980081d42a40d6543d38805b008f01aed5bdde9033a2af9bb16db480f33371a
products:
  - Salesforce Platform
---

# SurveyQuestionResponse

Represents a participant’s answer to a specific question.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyQuestionResponse](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestionresponse.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChoiceValue`|Choice Value|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Datatype`|Data Type|picklist| |255| | |
|`DateTimeValue`|Date Time Value|datetime| | | | |
|`DateValue`|Date Value|date| | | | |
|`Id`|Survey Question Response ID|id| |18| | |
|`InvitationId`|Survey Invitation ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTrueOrFalse`|True or False|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NumberValue`|Number Value|int|9| | | |
|`QuestionChoiceId`|Survey Question Choice ID|reference| |18| | |
|`QuestionId`|Survey Question ID|reference| |18| | |
|`Rank`|Rank|int|9| | | |
|`ResponseId`|Survey Response ID|reference| |18| | |
|`ResponseShortText`|Name|string| |255| | |
|`ResponseValue`|Response Value|textarea| |32000| | |
|`SurveyVersionId`|Survey Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

