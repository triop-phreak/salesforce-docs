---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17c36d2024043a781841762f426d517404d5ada187a1834a8c2332de1394a3bc
title: UserConfigTransferButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userconfigtransferbutton.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userconfigtransferbutton.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cce90aad03baa8356a2ed6db1b715da90f63b717f01ca5ad8b121a28cce30b4
products:
  - Salesforce Platform
---
# UserConfigTransferButton

Represents the association between a Chat configuration and a live chat button. This association allows users associated with a specific configuration to transfer chats to a button queue.

## Version

Introduced in API version 31.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### LiveChatButtonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the live chat button that agents can transfer chats to.
- **Relationship name:** LiveChatButton
- **Relationship type:** relationship
- **Refers to:** [LiveChatButton](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbutton.html)

### LiveChatUserConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Chat configuration; agents associated with this configuration can transfer chats to the chat button indicated by the `LiveChatButtonId`.
- **Relationship name:** LiveChatUserConfig
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatuserconfig.html)

