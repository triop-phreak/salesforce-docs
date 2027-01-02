---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b29ca388ed8abef40cb4b37bbeecb90d288f099af09ed4989f2d5cbae8ac5f8f
title: DataStatistics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datastatistics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datastatistics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dae675f125a20b24443eb4b990157363bcd2af503a431e426989ed4c2b7157f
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

