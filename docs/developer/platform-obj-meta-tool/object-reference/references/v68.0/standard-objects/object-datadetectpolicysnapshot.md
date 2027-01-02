---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92276d3749457ca2d650d0a36cd0b882405c0146023fc33d2d308d29f7017b5a
title: DataDetectPolicySnapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datadetectpolicysnapshot.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicysnapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a0e036cd6cd52ac55906772c3d4a97ffab197d4c04420ba25408cb299188136
products:
  - Salesforce Platform
---
# DataDetectPolicySnapshot

For internal use only.

## Version

Introduced in API version 62.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`

## Fields

### DataDetectPolicyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DataDetectPolicy
- **Relationship type:** relationship
- **Refers to:** [DataDetectPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicy.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Data Detect Policy Snapshot.

### RevisionNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### SerializedPolicy

- **Type:** textarea
- **Properties:** Nillable

### SerializedPolicyRef

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DataDetectPolicySnapshotFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

