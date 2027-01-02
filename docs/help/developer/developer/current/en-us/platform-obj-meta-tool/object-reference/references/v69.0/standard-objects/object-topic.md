---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96cab6763405f6b83551cd8b39ea1d46cf5e6a5d9b6eb197b9abf860cc85c171
title: Topic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-topic.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dda1669cbaeadfd2fe632784a130357c6ec3bae94e99c5ae24baa05b051b5408
products:
  - Salesforce Platform
---
# Topic

Represents a topic on a Chatter post or record.

## Version

Introduced in API version 26.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description of the topic.

### ManagedTopicType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Type of managed topic. Values are:

- `Content`
- `Featured`
- `Navigational`

This field is available in API version 44.0 and later.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the topic.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Identifier of the Experience Cloud site to which the topic belongs. This field is available only if digital experiences is enabled in your org.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### TalkingAbout

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** Number of people talking about the topic over the last two months, based on factors such as topic additions and comments on posts with the topic.

## Usage

Use this object to query a specific topic or to get a list of all topics, even those used solely in private groups and on records, and the number of people talking about them.

Use this object to create, edit, or delete topics. To create a topic, you must have the Create Topics permission. To edit a topic, you must have the Edit Topics permission. To delete a topic, you must have the Delete Topics or Modify All Data permission.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TopicFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 29.0.

