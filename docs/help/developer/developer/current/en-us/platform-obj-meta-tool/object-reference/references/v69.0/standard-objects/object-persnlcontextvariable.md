---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 185f0d48340b280235ca385e449ae254f64167f1b9993a9ace01203a17027a66
title: PersnlContextVariable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnlcontextvariable.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlcontextvariable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01f55d5c468974565bb99e14aec18c1934f37ffbaeee6f505779b8afbf8df43d
products:
  - Salesforce Platform
---
# PersnlContextVariable

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Personalization Context Variable.

### PersnlContextVariableDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlContextVariableDef
- **Relationship type:** relationship
- **Refers to:** PersnlContextVariableDef

### PersonalizationDataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

