---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41e761e3e26feb7e904fa5bba800654ecb75325c2f4ec481bc421b2e482f2494
title: AttribModelOutputKeyField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attribmodeloutputkeyfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodeloutputkeyfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a92445689575ca30a35589235639b34c6046dec9eabed239d0e1cc589f7fff8
products:
  - Salesforce Platform
---

# AttribModelOutputKeyField

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AttribModelOutputId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttribModelOutput
- **Relationship type:** masterdetail
- **Refers to:** [AttribModelOutput](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodeloutput.html)

### AttribModelOutputKeyFieldDefId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** AttribModelOutputKeyFieldDef
- **Relationship type:** relationship
- **Refers to:** AttribModelOutputKeyFieldDef

### ContentObjectFieldAlias

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### ContentObjectFieldId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ContentObjectField
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

### DefaultValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### FieldType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### IsNullable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Attribution Model Output Key Field.

### Sequence

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

