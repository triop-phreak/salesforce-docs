---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a95a5ccf8d23ed551b1b12119b80222143aae961bcf15baed1543cec0faa36f7
title: ConnectApi.AssociateRecordsWithRecipientInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/input-classes/apex-connectapi-input-survey-recipient-survey-subjects.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-recipient-survey-subjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 748415c4a68bfea1054f0b54732528df6d749e3a3ab4c8c65493907b812e547a
products:
  - Feedback Management
---

# ConnectApi.AssociateRecordsWithRecipientInput

Records associated with the survey invitation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`associateRecord​Ids`|List\<String>|ID of the associated records.|Required|50.0|
|`recipientId`|String|Participant ID with whose invitation the record should be associated.|Required|50.0|

