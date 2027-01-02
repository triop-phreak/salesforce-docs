---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21c59047196d1c5714c273a7996f891cad5441cdb1591f26673b5438436d7d8a
title: WebStoreNetwork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webstorenetwork.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstorenetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4a3664738b8be478f93ee05c087c0869766409eff888c9d076c5785689b9ed4
products:
  - Salesforce Platform
---
# WebStoreNetwork

Represents the relationship between a web store and an experience site.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must:

- Have CRUD read permission to access this object
- Be a Salesforce admin with CRUD create permission to create a new record in this object

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the web store network.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the experience site associated with the web store.

This field is a relationship field.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### SiteId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Relationship name:** Site
- **Relationship type:** relationship
- **Refers to:** [Site](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html)

### WebStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the web store associated with the experience site.

This field is a relationship field.
- **Relationship name:** WebStore
- **Relationship type:** masterdetail
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

## Usage

After you copy web store data between a sandbox and production, or between sandboxes, you can programmatically associate the copy with a different site by updating the corresponding WebStoreNetwork record. You can even change the association while the store is active. The site must use a template that’s compatible with the web store type, and the site can’t be associated with a store. Otherwise, you can change the association only by editing the web store in the UI.

