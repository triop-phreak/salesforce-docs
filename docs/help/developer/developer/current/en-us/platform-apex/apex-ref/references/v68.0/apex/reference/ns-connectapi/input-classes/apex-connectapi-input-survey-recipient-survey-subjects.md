---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a2f843515940d08cb121272368feaa26c8b7a2efd8bfc229e35a6325521156c
title: ConnectApi.AssociateRecordsWithRecipientInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-survey-recipient-survey-subjects.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-survey-recipient-survey-subjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09a9cd2129f942fa007a35c51398d0924d505c9bfa32a312d53504cd62e5a0f4
products:
  - Salesforce Platform
---

# ConnectApi.AssociateRecordsWithRecipientInput

Records associated with the survey invitation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`associateRecord​Ids`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|ID of the associated records.|Required|50.0|
|`recipientId`|String|Participant ID with whose invitation the record should be associated.|Required|50.0|

**See Also**  


-   [ConnectApi.SurveyInvitationEmailInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-survey-email.md)

