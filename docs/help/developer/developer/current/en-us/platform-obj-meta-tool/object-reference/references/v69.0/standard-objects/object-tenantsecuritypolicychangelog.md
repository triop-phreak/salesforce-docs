---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c796c3133b32300befb32c68b2780b134a8d1ff4e4ea65a7a46080a64b44d3fd
title: TenantSecurityPolicyChangeLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritypolicychangelog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritypolicychangelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12dc2cb634307ec27409b1598aba7ed45718c2404441868ed8fa0255760e3db4
products:
  - Salesforce Platform
---
# TenantSecurityPolicyChangeLog

Tracks changes to Security Center policy fields. Each record represents a single field change on a policy.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### Field

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the field that was changed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique identifier for the change log record.

### NewValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The new value of the field that was changed.

### OldValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The latest value of the field before it was changed.

### PolicyIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of this policy. Contains a unique virtual key from child to parent.

## Associated Objects

This object doesn't have associated objects.

