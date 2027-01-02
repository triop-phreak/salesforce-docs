---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66614c614d2e80ccfa03259782b9b941ebdc64c04bd91e956d7d565156851162
title: CustIndxStdMeasureDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-custindxstdmeasuredef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custindxstdmeasuredef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc4ad9d152180677c57055f44f186e1b2fb944897ecae41ac6f6743afea5f35a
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

