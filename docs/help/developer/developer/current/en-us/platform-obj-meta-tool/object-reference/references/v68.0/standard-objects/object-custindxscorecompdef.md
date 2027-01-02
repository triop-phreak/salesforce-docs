---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b04a42e8e8977f1aa9e6a246e73acb84b3bf2d81fdbd16cfa744345890826b13
title: CustIndxScoreCompDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-custindxscorecompdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custindxscorecompdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 449892b6dfd8697296092aa9f121b09462284dd4479eaf2f7719ad3ffe5ed256
products:
  - Salesforce Platform
---
# CustIndxScoreCompDef

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ComponentReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ComponentReference
- **Relationship type:** polymorphic
- **Refers to:** CustIndxScoreDefVrsn, CustIndxStdMeasureVrsn

### ComponentType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CustIndxScoreDefVrsnId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** CustIndxScoreDefVrsn
- **Relationship type:** relationship
- **Refers to:** CustIndxScoreDefVrsn

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Customer Index Score Composition Definition.

### Weight

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

