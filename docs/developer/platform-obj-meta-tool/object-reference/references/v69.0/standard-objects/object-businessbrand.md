---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86237bca8cbcbcb226b6a87181b53354a3a02815b0f02532c203fe120e849792
title: BusinessBrand
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-businessbrand.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessbrand.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f19ae3d8c1b7849fab138ca9fc2dd765b111b27557c25addea368069d6ccee08
products:
  - Salesforce Platform
---

# BusinessBrand

Represents a unique brand for a business that belongs to a parent entity.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of this business brand.

### OrgId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Salesforce ID of the business brand.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the parent entity that this business brand is a child of.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [BusinessBrand](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessbrand.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BusinessBrandChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

