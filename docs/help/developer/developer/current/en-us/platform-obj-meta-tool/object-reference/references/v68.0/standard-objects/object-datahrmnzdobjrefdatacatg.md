---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41bb72120890f7e18bc49be473f79fef125ef24c68a53f0b5a47c3edf6cedb28
title: DataHrmnzdObjRefDataCatg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datahrmnzdobjrefdatacatg.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datahrmnzdobjrefdatacatg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09ead02385aa53ca673551a5184d91a75346f5c2800495bc2b9a0ca77c1182f1
products:
  - Salesforce Platform
---
# DataHrmnzdObjRefDataCatg

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### DataCategoryGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Relationship name:** DataCategoryGroup
- **Relationship type:** relationship
- **Refers to:** DataCategoryGroup

### DataCategoryGroupName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 68.0

### DataCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Relationship name:** DataCategory
- **Relationship type:** relationship
- **Refers to:** DataCategory

### DataCategoryName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 68.0

### DataCategoryRuleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Relationship name:** DataCategoryRule
- **Relationship type:** relationship
- **Refers to:** DataCategoryRule

### DataHarmonizedModelObjRefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Relationship name:** DataHarmonizedModelObjRef
- **Relationship type:** relationship
- **Refers to:** DataHarmonizedModelObjRef

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Data Harmonized Object Reference Data Category.

