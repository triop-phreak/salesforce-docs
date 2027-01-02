---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f2a81d29c5062dc2ee5dc1f940508cfb9a8ed41a8c066c9c881f560e289c122
title: ProductCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productcatalog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78a3e2eec51658c35579d9b6a4fe5bd1e68a6214f4e96394a9c9682bcad59499
products:
  - Salesforce Platform
---
# ProductCatalog

The container that holds a Product Category hierarchy.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have the Industries, Retail, or B2B Commerce license.

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the ProductCatlog record.

### NumberOfCategories

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Number of ProductCategory records assigned to this ProductCatalog record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductCatalogHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProductCatalogFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProductCatalogChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

- [ProductCatalogOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

