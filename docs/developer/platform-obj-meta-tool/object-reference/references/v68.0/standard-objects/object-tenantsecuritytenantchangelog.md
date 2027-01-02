---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 815ecf83749ff87f37f07907bbe8be177129aebc7f5085ef2ebdf063556bb324
title: TenantSecurityTenantChangeLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritytenantchangelog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritytenantchangelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 460c361de99e079454edba430850bf19d6b7c937b35b462d1de9381e58c1c730
products:
  - Salesforce Platform
---
# TenantSecurityTenantChangeLog

Tracks changes to Security Center tenant fields. Each record represents a single field change on a tenant.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Field

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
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

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the tenant associated with this change log record.

