---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bee5415cc05e00f181dac103241e84c841c25c99a0f4c2adce3f0abab321de19
title: UserConfigTransferSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userconfigtransferskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userconfigtransferskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aea7a7c0fac1187537cedf55e3d020a91a3a1426fe6314839c917849ef7900f
products:
  - Salesforce Platform
---
# UserConfigTransferSkill

Represents the association between a Chat configuration and a skill. This association allows users associated with a specific configuration to transfer chats to agents who have that skill.

## Version

Introduced in API version 31.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### LiveChatUserConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Chat configuration; agents associated with this configuration can transfer chats to the chat button indicated by the `LiveChatButtonId`.
- **Relationship name:** LiveChatUserConfig
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatuserconfig.html)

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the skill group that agents can transfer chats to.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

