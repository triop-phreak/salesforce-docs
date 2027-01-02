---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61562e04d29944825d449bc3f1bb4ff2202111cb9a3404339bae14c3ba57e980
title: ConnectApi.EmailMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-emailmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-emailmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b980515ab58d89025a002dce9705a21f7eaff5680c70170f9eb47be35c9f9d96
products:
  - Salesforce Platform
---

# ConnectApi.EmailMessage

Email message from a case.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.EmailMessageCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-email-message-capability.md) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`direction`|`ConnectApi.Email​MessageDirection` Enum|The direction of the email message.<ul><li>`Inbound`—An inbound message (sent by a customer).</li><li>`Outbound`—An outbound message (sent to a customer by a support agent).</li></ul>|29.0–31.0|
|`emailMessageId`|String|The ID of the email message.|29.0–31.0|
|`subject`|String|The subject of the email message.|29.0–31.0|
|`textBody`|String|The body of the email message.|29.0–31.0|
|`toAddresses`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.EmailAddress`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-emailaddress.md#connectapiemailaddress)>|A list of email addresses to send the message to.|29.0–31.0|

