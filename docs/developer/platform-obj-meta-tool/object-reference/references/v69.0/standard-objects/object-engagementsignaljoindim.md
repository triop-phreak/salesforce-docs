---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12774a53836f30e9d714c52fca15dd9ec96fc204d08b5d7df11a9ecc90a310e4
title: EngagementSignalJoinDim
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-engagementsignaljoindim.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignaljoindim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cbdc26f52a70713676868e6dedff4bc8595b33709ff451c6d4be38e817eaffd
products:
  - Salesforce Platform
---
# EngagementSignalJoinDim

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DimSourceContentObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DimSourceContentObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

### EngagementSignalId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** EngagementSignal
- **Relationship type:** masterdetail
- **Refers to:** [EngagementSignal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignal.html)

### EngagementSignalJoinDimDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** EngagementSignalJoinDimDef
- **Relationship type:** relationship
- **Refers to:** EngagementSignalJoinDimDef

### RelationshipPathOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### SourceContentObjectRelationshipId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** SourceContentObjectRelationship
- **Relationship type:** relationship
- **Refers to:** FieldSrcTrgtRelationship

