---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 022fa3ace5452aa71152c0115d0565a969dd9a33c4ec2368eb05853b78de2aea
title: CustIndxScoreCompDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-custindxscorecompdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custindxscorecompdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea09d20e6014ae505483336a74794ec0d494ff262aafd3a5afbeb5f4770ec097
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

