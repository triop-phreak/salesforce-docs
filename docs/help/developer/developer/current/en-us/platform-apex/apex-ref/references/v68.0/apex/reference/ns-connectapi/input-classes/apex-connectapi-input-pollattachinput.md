---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14b89417e50be572e789e07d582ff3268d403f881e0a0496fff3826a29961bed
title: ConnectApi.PollAttachmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-pollattachinput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-pollattachinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7e43ba947ffe66941d5ea6187ba8a36af64d7eb2b0904690b8415ee01554f20
products:
  - Salesforce Platform
---

# ConnectApi.PollAttachmentInput

Attach a poll to a feed item.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, use [ConnectApi.PollCapabilityInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-poll-capability.md).

Subclass of [ConnectApi.FeedItemAttachmentInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-feeditematt.md).

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`pollChoices`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|The text labels for the poll items. Polls must contain between 2 to 10 poll choices.|28.0–31.0|

