---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67ac32204381f90723d6f2a054bdacfcfa071deb9ad94318967097298eeff7fa
title: ChatterExtensionConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-chatterextensionconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatterextensionconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eabb3768c9bf4819fb435a96fcf9257a0f850fbf3fa299e1815fc02682a32da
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

