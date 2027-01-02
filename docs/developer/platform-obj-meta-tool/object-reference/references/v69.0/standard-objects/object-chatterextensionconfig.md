---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4310b43a75b6a3fc854997d03b4b5671a71e0f429108b04176ef7991997f7099
title: ChatterExtensionConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-chatterextensionconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatterextensionconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23b4446ba93854f967eaecaa8384706a60bbc464b2c75f77e30ac19556f4ae6c
products:
  - Salesforce Platform
---

# ChatterExtensionConfig

Configuration for the Chatter extension for Experience Cloud sites.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CanCreate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether the `ChatterExtension` can create an instance that appears by rendering.

### CanRead

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether the `ChatterExtension` can be viewed.

### ChatterExtensionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the `ChatterExtension`.

This is a relationship field.
- **Relationship name:** ChatterExtension
- **Relationship type:** relationship
- **Refers to:** [ChatterExtension](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatterextension.html)

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Experience Cloud site where the `ChatterExtension` is deployed.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### Position

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The position of the `ChatterExtension` icon in the Chatter publisher.
- **Default value:** 1

