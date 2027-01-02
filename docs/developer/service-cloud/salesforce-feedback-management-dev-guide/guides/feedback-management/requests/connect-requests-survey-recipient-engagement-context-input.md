---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fa8545e8ab92b0337fdc228c6d2b36bf4acc19068844cf6d9f865f79f7139d7
title: Survey Recipient Engagement Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-recipient-engagement-context-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-recipient-engagement-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 355d4e7d5edb8f3a0fdb5d09b4287a95fc3997305b685af0dc16c5109189fcca
products:
  - Feedback Management
---

# Survey Recipient Engagement Context Input

Context based on which the survey invitation is sent to a participant.

## Root XML Tag

`<SurveyRecipientEngagementContextInput>`

## JSON Example

```nolang
{"recipientId" : "003x0000003j8CEAAY","recipientEngagementContext":{"TestKey" :"TestValue"}}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`recipient​Engagement​Context`|Map\<String, String>|Map each recipient with the context based on which the survey invitation is emailed.|Required|50.0|
|`recipientId`|String|Participant ID with whom the engagement context should be associated.|Required|50.0|

