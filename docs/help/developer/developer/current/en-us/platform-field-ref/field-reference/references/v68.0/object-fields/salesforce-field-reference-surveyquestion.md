---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c46bef255abb5a812088becc16b309b9b5ab1508ba4844bd80b9cb81c923b0c4
title: SurveyQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyquestion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e12d88c2e0fb310a729728b65ea12851c9def42daebfe38a2f445fe1a069cf6
products:
  - Salesforce Platform
---

# SurveyQuestion

Represents a question in a survey.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyQuestion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestion.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInfo`|Additional Info|textarea| |65535| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Survey Question ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDeprecated`|Is Deprecated|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PageDisplayOrder`|Page Display Order|int|9| | | |
|`PageName`|Survey Page Name|string| |80| | |
|`QuestionChoiceCount`|Question Choice Count|int|9| | | |
|`QuestionName`|Question Name|textarea| |4000| | |
|`QuestionOrder`|Display Order|int|9| | | |
|`QuestionType`|Question Type|picklist| |255| | |
|`RelatedQuestionId`|Survey Question ID|reference| |18| | |
|`SubQuestionDisplayOrder`|Sub Question Sequence Display Order|int|9| | | |
|`SurveyPageId`|Survey Page ID|reference| |18| | |
|`SurveyVersionId`|Survey Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ValidationType`|Validation Type|picklist| |255| | |

