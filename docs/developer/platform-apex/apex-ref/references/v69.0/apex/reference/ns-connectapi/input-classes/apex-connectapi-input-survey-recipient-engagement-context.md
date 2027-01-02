---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b3b78d6f5e2fb772308292bc395fd9978e49898c23f8240d4aedb53b5c1060
title: ConnectApi.RecipientEngagementContextInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-survey-recipient-engagement-context.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-survey-recipient-engagement-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a3c3f3e350c19e755c056c494f505ec4f387b32a97a6f758e220b703690db32
products:
  - Salesforce Platform
---

# ConnectApi.RecipientEngagementContextInput

Context based on which the survey invitation is sent to a participant.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`recipient​Engagement​Context`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map each recipient with the context based on which the survey invitation is emailed.|Required|50.0|
|`recipientId`|String|Participant ID with whom the engagement context should be associated.|Required|50.0|

**See Also**  


-   [ConnectApi.SurveyInvitationEmailInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-survey-email.md)

