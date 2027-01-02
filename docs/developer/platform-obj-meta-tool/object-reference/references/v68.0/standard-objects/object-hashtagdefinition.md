---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05b8077abd3befae54902e760161393295f2691545db9d263afabe923a277efc
title: HashtagDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-hashtagdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-hashtagdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee78500132546d28d1c94876d74de766ae241d0017f05ff5493f0547e6356089
products:
  - Salesforce Platform
---
# HashtagDefinition

HashtagDefinition represents hashtag (#) topics in public Chatter posts and comments. Public posts and comments include those on profiles and in public groups, but not those on records or in private groups.

## Version

Introduced in API version 26.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### HashtagCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times a hashtag topic is used.

### Name

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The string of characters following the hashtag (#) in a hashtag topic.

### NameNorm

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The string of characters following the hashtag (#) in a hashtag topic, normalized to remove capitalization and punctuation.

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Identifier of the community to which the HashtagDefinition belongs. This field is available only if digital experiences is enabled in your org.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

## Usage

Use this object to identify public hashtag topics and see how often they’re used.

