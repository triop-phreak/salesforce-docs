---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 185f8c434e66d2adab631791771b3f13239bfc390447c3fa5adc80249d348ab9
title: ChannelProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-channelprogram.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47d0561dfda7f6455ae023ec52e8cecf686ba3fe292dc3663cb0a7d901a7025e
products:
  - Salesforce Platform
---
# ChannelProgram

Represents a channel program that vendors use to market and sell their products through channel partners.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Category of the channel program. Categories group channel programs by type. For example, a reseller category would include all the different regional reseller channel programs.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the channel program.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the channel program is active. New channel programs are inactive by default.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the channel program.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ChannelProgramFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ChannelProgramHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ChannelProgramOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ChannelProgramShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

