---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc9ad73d4eeb25ac18830b0cf60d552504b6f5b066fd7d3eef08b5698497cc29
title: BusinessBrand
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-businessbrand.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessbrand.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce1bf3770b30819a03c81a38e8da255cfc20ae9c6f04bba86f107ac7d36a06b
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

