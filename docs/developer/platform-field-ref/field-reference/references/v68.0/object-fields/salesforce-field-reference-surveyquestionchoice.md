---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfbf489081707c7d9e80c4ecfbce293f5fd27161f2ca0fbb4cb0c49bdae46f64
title: SurveyQuestionChoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyquestionchoice.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyquestionchoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d062cd7962c77bc06e5394c2b440770e27f69a42e868436f84a0f7a5ab30cba
products:
  - Salesforce Platform
---

# SurveyQuestionChoice

Represents an answer choice that a participant can select for a survey question.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyQuestionChoice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestionchoice.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DisplayOrder`|Display Order|int|9| | | |
|`Id`|Survey Question Choice ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDeprecated`|Is Deprecated|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`QuestionId`|Survey Question ID|reference| |18| | |
|`SurveyVersionId`|Survey Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

