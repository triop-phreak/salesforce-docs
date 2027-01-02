---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3876b732714992db324dae05242f1266ff0239f3795edcce82bb7d00e2db1c7f
title: SvcCatalogCategoryItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-svccatalogcategoryitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogcategoryitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94bcd1bfb339042cfa3875e24ad390012cf89cd678c6e313f592f13b2630692d
products:
  - Salesforce Platform
---
# SvcCatalogCategoryItem

Represents an association between a Service Catalog item and category. Service catalog items can be grouped into categories.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, get the Service Catalog Access permission set license, Employee Productivity Starter license, or Employee Productivity Plus add-on license.

## Fields

### IsPrimaryCategory

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether the category is the primary category for a catalog item.

The default value is `false`.
- **Default value:** false

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Controls the order in which catalog items appear by default when you're viewing all items in a single category.

### SvcCatalogCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the category for which the service category item belongs.

This field is a relationship field.
- **Relationship name:** SvcCatalogCategory
- **Relationship type:** relationship
- **Refers to:** [SvcCatalogCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogcategory.html)

### SvcCatalogItemDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the service category item definition.

This field is a relationship field.
- **Relationship name:** SvcCatalogItemDef
- **Relationship type:** masterdetail
- **Refers to:** [SvcCatalogItemDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogitemdef.html)

