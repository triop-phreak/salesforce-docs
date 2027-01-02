---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ed732a8ba02505e057c8762efede9ae573f1099e845c00271e97794316c7ea
title: ConnectApi.RecipientEngagementContextInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/input-classes/apex-connectapi-input-survey-recipient-engagement-context.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-recipient-engagement-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 846b9fd2724c7841bc0b578538ab3859ce68a06577867d8ed96aefbf1efa33c4
products:
  - Feedback Management
---

# ConnectApi.RecipientEngagementContextInput

Context based on which the survey invitation is sent to a participant.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`recipient​Engagement​Context`|Map\<String, String>|Map each recipient with the context based on which the survey invitation is emailed.|Required|50.0|
|`recipientId`|String|Participant ID with whom the engagement context should be associated.|Required|50.0|

