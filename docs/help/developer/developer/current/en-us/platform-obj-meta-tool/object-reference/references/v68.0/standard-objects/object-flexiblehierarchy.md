---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b511508354e217cab9855e6a62698da1264853680b7459afe08774d970830fba
title: FlexibleHierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-flexiblehierarchy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flexiblehierarchy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59982db610f5192b3a15e4a347a4d34fa349b7b1df0423f2c2451936499167ec
products:
  - Salesforce Platform
---
# FlexibleHierarchy

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 68.0

### EffectiveFromDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### EffectiveToDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### HierarchyTypeReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** HierarchyTypeReference
- **Relationship type:** relationship
- **Refers to:** RelationshipGraphDefinition

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsAutoSync

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Default value:** false

### IsOutOfSync

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Default value:** false

### LastSyncEvaluationDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the FlexibleHierarchy.

### RootRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### RootRecordObject

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### SourceSystemIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### SourceSystemName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### ValidationError

- **Type:** textarea
- **Properties:** Create, Nillable, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlexibleHierarchyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FlexibleHierarchyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FlexibleHierarchyChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 66.0.

