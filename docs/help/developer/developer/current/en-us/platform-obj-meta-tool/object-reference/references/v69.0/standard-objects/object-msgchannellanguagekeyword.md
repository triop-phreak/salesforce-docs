---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 568a1574814a2a7b4820b3546c3b335405a849d6bad668852aa1359cbd0dd4da
title: MsgChannelLanguageKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-msgchannellanguagekeyword.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-msgchannellanguagekeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38c4b0bdb46ea1672b26b1ac5b674b6d9f544033bf943d70ab906c35f1a66585
products:
  - Salesforce Platform
---
# MsgChannelLanguageKeyword

Represents the consent configuration for a Messaging channel.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `delete()`, `query()`, `retrieve()`, `search()`

## Fields

### CustomKeywords

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The keywords a Messaging end user can send to receive the Custom Response.

### CustomResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The automated response sent when a Messaging end user sends a Custom Keyword.

### DoubleOptInKeywords

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The keywords a Messaging end user can send to doubly opt in to receiving messages.

### HelpKeywords

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The keywords a Messaging end user can send to request help during a Messaging session.

### HelpResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The automated response sent when a Messaging end user requests help.

### MasterLanguage

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The language used for this consent configuration.

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the associated Messaging channel.

This is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** masterdetail
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### MessagingChannelUsageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the associated Messaging channel usage record, which is in turn associated with a messaging channel.

This is a relationship field.
- **Relationship name:** MessagingChannelUsage
- **Relationship type:** relationship
- **Refers to:** [MessagingChannelUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannelusage.html)

### OptInConfirmation

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The automated response sent when a Messaging end user opts in to receiving messages.

### OptInKeywords

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The keywords a Messaging end user can send to explicitly opt in to receiving messages.

### OptOutConfirmation

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The automated response sent when a Messaging end user opts out of receiving messages.

### OptOutKeywords

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The keywords a Messaging end user can send to opt out of receiving messages.

