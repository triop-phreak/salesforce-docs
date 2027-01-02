---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bb964070424e104829da4e3465b0ae736eefe6582def0084d466436f6340f1f
title: KnowledgeableUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-knowledgeableuser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgeableuser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84d5f80991a37fee8474095da3bf7aa26674a85aa8761346c4369d71679abace
products:
  - Salesforce Platform
---
# KnowledgeableUser

Represents a user identified as knowledgeable about a specific topic, and ranks them relative to other knowledgeable users.

## Version

Introduced in API version 31.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the Experience Cloud site the topic exists in. This field is available only if digigal experiences is enabled for your org.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### RawRank

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Rank of this user’s knowledge on the topic relative to other users.

### TopicId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique ID for the topic in Salesforce.
- **Relationship name:** Topic
- **Relationship type:** relationship
- **Refers to:** [Topic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topic.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique ID for the user in Salesforce.
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

