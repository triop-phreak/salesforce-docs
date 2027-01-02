---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29b225fef87522f98b1674f98712e23d7d984dc04f68e608e7be103029428213
title: TenantSecurityPolicyChangeLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritypolicychangelog.md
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

