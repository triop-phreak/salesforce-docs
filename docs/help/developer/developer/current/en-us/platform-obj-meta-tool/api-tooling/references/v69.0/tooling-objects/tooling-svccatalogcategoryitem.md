---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f72d70f4189a79b77fac68dc751453b4955fd95e304bbaf631e898d01de99b
title: SvcCatalogCategoryItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-svccatalogcategoryitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-svccatalogcategoryitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 429e347c755a317ef64658338dfeb8a408c17d6244971adf0b02f0f54e1c750a
products:
  - Salesforce Platform
---

# SvcCatalogCategoryItem

Represents the assignment of this service to a category within the Service Catalog.

## Version

Introduced in API version 53.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- Available to customers with Employee Productivity Plus or IT Service Center add-ons.

## Fields

### IsPrimaryCategory

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines if the catalog category (`SvcCatalogCategory`) is the primary category for this catalog item. Each`SvcCatalogItemDef` component can only have one category with this attribute set to `true`.

The default value is 'false'.
- **Default value:** false

### SortOrder

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The position of the catalog item relative to other catalog items in the catalog category.

### SvcCatalogCategoryId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The catalog category that the catalog item is assigned to.

This is a relationship field.
- **Relationship name:** SvcCatalogCategory
- **Relationship type:** relationship
- **Refers to:** [SvcCatalogCategory](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-svccatalogcategory.html)

### SvcCatalogItemDefId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** Reference to the `SvcCatalogItemDef`.

This is a relationship field.
- **Relationship name:** SvcCatalogItemDef
- **Relationship type:** masterdetail
- **Refers to:** [SvcCatalogItemDef](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-svccatalogitemdef.html)

