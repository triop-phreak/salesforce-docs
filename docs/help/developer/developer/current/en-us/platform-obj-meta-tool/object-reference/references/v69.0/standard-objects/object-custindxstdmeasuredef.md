---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f35c0a80b79b5abdb1e27857c5b5e404f66172cb192ad872618fff4e67f8d002
title: CustIndxStdMeasureDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-custindxstdmeasuredef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custindxstdmeasuredef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7439f8f20c10d62527ba347d858e50e5a2d68058473b6c77ed0820b14c4fcd8
products:
  - Salesforce Platform
---

# CustIndxStdMeasureDef

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CustIndxMeasureDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** CustIndxMeasureDefinition
- **Relationship type:** relationship
- **Refers to:** CustIndxMeasureDefinition

### CustIndxScoreDefVrsnId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** CustIndxScoreDefVrsn
- **Relationship type:** relationship
- **Refers to:** CustIndxScoreDefVrsn

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Customer Index Standardized Measure Def.

