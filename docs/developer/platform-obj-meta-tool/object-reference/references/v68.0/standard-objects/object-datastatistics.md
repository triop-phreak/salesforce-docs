---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faf1ffde17339ae23a2d2e3f41c6931c1277e5253d5840a326970c50a70aa5d2
title: DataStatistics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datastatistics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datastatistics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 060120611aabfc0a277e73c3e7754a7a571eae2f7919890243dfa276fa1ce84a
products:
  - Salesforce Platform
---
# DataStatistics

For internal use only.

## Version

Introduced in API version 36.0.

## Supported Calls

`describeSObjects()`

## Fields

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort

### StatType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### StatValue

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

