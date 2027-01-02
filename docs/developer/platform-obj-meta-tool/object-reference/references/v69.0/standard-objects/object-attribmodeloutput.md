---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af54cdff7f78e33322479211c88424f7d5f74065edf2e6f9c1879ed7707b8e66
title: AttribModelOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attribmodeloutput.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodeloutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aec9c5b6c23453812a08cd167be7dee362d75216e7ae0f5445f5958b1c306378
products:
  - Salesforce Platform
---

# AttribModelOutput

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AttribModelId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttribModel
- **Relationship type:** masterdetail
- **Refers to:** [AttribModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodel.html)

### AttribModelOutputDefId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** AttribModelOutputDef
- **Relationship type:** relationship
- **Refers to:** AttribModelOutputDef

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Attribution Model Output.

### OutputDataLakeObjectApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### OutputDataLakeObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** OutputDataLakeObject
- **Relationship type:** relationship
- **Refers to:** MktDataLakeObject

### OutputDataModelObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** OutputDataModelObject
- **Relationship type:** relationship
- **Refers to:** MktDataModelObject

