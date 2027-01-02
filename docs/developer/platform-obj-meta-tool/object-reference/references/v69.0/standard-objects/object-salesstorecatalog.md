---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab4f91284b36269157cd77383241b48edd4ff0ad6cc412a4c6d2c86290c5c0f2
title: SalesStoreCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesstorecatalog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesstorecatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1bf9ceb60c96e3b52921f82a76be8e408ea3e156830d9e2647bde7dd46b10ce
products:
  - Salesforce Platform
---
# SalesStoreCatalog

Represents the catalog associated with a store.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access a store.

## Fields

### ImplementorType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The type of implementor. WebStoreCatalog is the only available implementor type for SalesStoreCatalog.

### ProductCatalogId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID that references the product catalog.
- **Relationship name:** ProductCatalog
- **Relationship type:** masterdetail
- **Refers to:** [ProductCatalog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcatalog.html)

### SalesStoreId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID that references the store.
- **Relationship name:** SalesStore
- **Relationship type:** masterdetail
- **Refers to:** SalesStore

