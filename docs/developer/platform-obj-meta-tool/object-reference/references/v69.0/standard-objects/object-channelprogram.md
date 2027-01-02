---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b4e5a430f186a73007bb3a5d1b6026e938967e8a5640f2747d3a8c494e3da8e
title: ChannelProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-channelprogram.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27e4e6286c847a0874ff944f786f6da22e1da2e4f93a19b74354b8764b224caa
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

