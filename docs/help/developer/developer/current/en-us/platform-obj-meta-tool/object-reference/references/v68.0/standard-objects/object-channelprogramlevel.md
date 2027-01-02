---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfb5903a9ae9fccdf246de4e6859545e93505b9eaffccdb2f5e4fadff0f61655
title: ChannelProgramLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-channelprogramlevel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogramlevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f85b5da3a44043157bf15bb95a000e49c8cbfb5899230192f600fc5d8d410b7
products:
  - Salesforce Platform
---
# ChannelProgramLevel

Represents a level, based on member experience, in a channel program.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitsInformation

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 64.0
- **Description:** Stores information about the benefits associated with this channel program level.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the channel program level.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the channel program level.

### ProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the channel program.
- **Relationship name:** Program
- **Relationship type:** masterdetail
- **Refers to:** [ChannelProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html)

### Rank

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An integer associated with the level. For example, 1 represents the lowest level, 2 the next level up, etc.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ChannelProgramLevelFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ChannelProgramLevelHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ChannelProgramLevelOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ChannelProgramLevelShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 43.0.

