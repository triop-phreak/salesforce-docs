---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bef97490aaa21cf5890480423ac0361c1cc85bbc89807d642c1563a95cf10c4
title: MessagingChannelSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-messagingchannelskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannelskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2f28834ac197750a0bd9ad79cc095aad9d7bac227e86beeabc5f0c74dbcd09a
products:
  - Salesforce Platform
---
# MessagingChannelSkill

Junction object that represents an association between MessagingChannel and Skill.

For example, when we want to use Omni-Channel skills-based routing in Live message, this object maintains the mapping between the messaging channel and the skill.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.md).

This is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** masterdetail
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.md).

This is a relationship field.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

