---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fb8a14c8eb9d674f6f91c653cd1ea06eae7d02bf4b23536b7a610cf43525887
title: rejectChat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-automated-chat-invitations-api-rejectchat.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api-rejectchat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 908078bd0bce46698a5239d8999f7e5fdd271e9410fd06bd6475a0b83d952154
products:
  - Service Cloud
---

# rejectChat

Use the `rejectChat` method to reject and retract an invitation that’s been sent to a customer.

## Usage

Rejects an invitation and causes it to be retracted.

Available in API versions 28.0 and later.

## Syntax

<code><strong>void</strong> rejectChat(<strong>String</strong> buttonId)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`buttonId`|String|The ID of the chat button for which to reject chats.|Available in API versions 28.0 and later.|

