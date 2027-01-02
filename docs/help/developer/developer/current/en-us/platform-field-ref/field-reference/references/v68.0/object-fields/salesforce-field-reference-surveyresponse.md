---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4b7018efd4f8eed2521c9bcd4ea141b0250cbcd23173176d0aa6bd6b24216dc
title: SurveyResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6cd0926c77035e4b1ff5936ee2e0dfc0b6592fbce11e92832ca359e23c677b6
products:
  - Salesforce Platform
---

# SurveyResponse

Represents information about a participant’s response to a survey, such as the status of the response, the participant’s location, and when the survey was completed.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyResponse](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyresponse.htm) in the *Agentforce Life Sciences Developer Guide*, *Object Reference for the Salesforce Platform*, and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompletionDateTime`|Response Completion Date and Time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataMapperExecutionStatus`|Data Mapper Execution Status|picklist| |255| | |
|`Id`|Survey Response ID|id| |18| | |
|`InterviewGuid`|Interview GUID|string| |255| | |
|`InterviewId`|Interview ID|reference| |18| | |
|`InvitationId`|Survey Invitation ID|reference| |18| | |
|`IpAddress`|Response IP Address|string| |39| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Response Language|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Response Latitude|double| | |18|15|
|`Location`|Response Location|location|0|0|0|0|
|`Longitude`|Response Longitude|double| | |18|15|
|`Name`|Response Name|string| |255| | |
|`Status`|Response Status|picklist| |255| | |
|`SubmitterId`|Response Submitter ID|reference| |18| | |
|`SurveyId`|Survey ID|reference| |18| | |
|`SurveyVersionId`|Survey Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

