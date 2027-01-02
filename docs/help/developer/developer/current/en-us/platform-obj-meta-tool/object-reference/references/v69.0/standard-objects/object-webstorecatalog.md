---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63b5ed77aa89579a334512956634ca462ac2d152d562b685626b9a1480f37fb3
title: WebStoreCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webstorecatalog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstorecatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a76c6029b793c09c0b6eee90fbf15ce603ea6b318a559d477c3ee0d3c11cbe5
products:
  - Salesforce Platform
---
# WebStoreCatalog

Represents the collection of products associated with a store.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access product media.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the catalog.

### ProductCatalogId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the catalog, containing products.
- **Relationship name:** ProductCatalog
- **Relationship type:** masterdetail
- **Refers to:** [ProductCatalog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcatalog.html)

### SalesStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the store that the catalog is associated with. This field is unique within your org.
- **Relationship name:** SalesStore
- **Relationship type:** masterdetail
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WebStoreCatalogHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

