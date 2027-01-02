---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed1fe6223e0496fc424fee237970c0ee8ec1755d5c1651a4204def4419424846
title: AttribModelOutputKeyField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-attribmodeloutputkeyfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodeloutputkeyfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a596f10774decaf6a3b2b5e744e8fd49915da4489c9479299149cdb9467237d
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

