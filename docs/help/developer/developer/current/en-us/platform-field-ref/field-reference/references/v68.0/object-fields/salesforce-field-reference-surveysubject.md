---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1971a6054d2c5f8d8bd48c3bdec130020d8f7362b75a314dab4b7e31f570f773
title: SurveySubject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveysubject.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveysubject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c41bcfd2639435b83afb24513149620ab44267c32f3468b865a28e79c1a968f
products:
  - Salesforce Platform
---

# SurveySubject

Represents a relationship between a survey and another object, such as an account or a case.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveySubject](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveysubject.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Survey Subject ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Record Name|string| |255| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SubjectEntityType`|Related Object|picklist| |255| | |
|`SubjectId`|Subject ID|reference| |18| | |
|`SurveyId`|Survey ID|reference| |18| | |
|`SurveyInvitationId`|Survey Invitation ID|reference| |18| | |
|`SurveyResponseId`|Survey Response ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

