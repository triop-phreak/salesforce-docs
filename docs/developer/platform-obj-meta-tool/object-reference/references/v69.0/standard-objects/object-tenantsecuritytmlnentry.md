---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bddddbd94e6d644a9e0adda56274b9de083376474d77072510f56fa43585e2d4
title: TenantSecurityTmlnEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritytmlnentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritytmlnentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43b37707fe4d85f1df6113d13ef84a6990f416ef43d3bb79f517839f584a562c
products:
  - Salesforce Platform
---
# TenantSecurityTmlnEntry

Represents an entry on a Security Center timeline that records an event and the time period it spans. For more information, see [Threat Detection](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.real_time_em_threat_detection.htm). This object is available to Security Center subscribers in API version 66.0 and later.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A summary of the events that this timeline entry represents.

### EndTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the timeline entry ends.

### EventData

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Additional event data or source details for the timeline entry.

### EventIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID of the source event.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique, system-generated identifier for the TenantSecurityTmlnEntry record.

### StartTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the timeline entry starts.

