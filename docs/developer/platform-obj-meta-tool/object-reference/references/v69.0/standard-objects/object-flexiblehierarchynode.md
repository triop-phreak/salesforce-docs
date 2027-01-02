---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8bbd752a5dbc41bcb2dadcfbba9a337db599d6aba8a244e66bd472e18ece3eb
title: FlexibleHierarchyNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-flexiblehierarchynode.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flexiblehierarchynode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7252bd91f341fdeef34369ed0574180a158673dd1d5374910799a203c2ba05e8
products:
  - Salesforce Platform
---
# FlexibleHierarchyNode

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### FlexibleHierarchyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** FlexibleHierarchy
- **Relationship type:** masterdetail
- **Refers to:** [FlexibleHierarchy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flexiblehierarchy.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the FlexibleHierarchyNode.

### PathToRoot

- **Type:** textarea
- **Properties:** Nillable

### ReferenceRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### ReferenceRecordObject

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SourceSystemIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### SourceSystemName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SubtreeHash

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlexibleHierarchyNodeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FlexibleHierarchyNodeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FlexibleHierarchyNodeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 66.0.

