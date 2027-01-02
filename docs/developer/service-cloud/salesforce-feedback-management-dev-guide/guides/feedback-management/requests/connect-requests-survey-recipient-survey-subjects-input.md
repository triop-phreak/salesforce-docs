---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63e4a910110fd0226f4024799e9c353aa5091ecd5069d5d1f5ae940e0afc8052
title: Survey Recipient Survey Subjects Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-recipient-survey-subjects-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-recipient-survey-subjects-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bba50ca5f96c5f57faeece4dc73a4f75fce2958a7e00833f698ef17d94a002c
products:
  - Feedback Management
---

# Survey Recipient Survey Subjects Input

Records associated with the survey invitation.

## Root XML Tag

`<SurveyRecipientSurveySubjectsInput>`

## JSON Example

```nolang
{"recipientId":"003x0000003j8CEAAY","associateRecordIds":["001x0000004EWIZAA4"]}
```

## Properties

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`associateRecord​Ids`|List\<String>|ID of the associated records.|Required|50.0|
|`recipientId`|String|Participant ID with whose invitation the record should be associated.|Required|50.0|

