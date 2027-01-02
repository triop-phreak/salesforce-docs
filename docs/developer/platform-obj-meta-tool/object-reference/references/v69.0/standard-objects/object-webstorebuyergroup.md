---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf910e488915821f8ca2d3c67bb9ee3d74a6ada8cf3250511bb7612d481d6056
title: WebStoreBuyerGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webstorebuyergroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstorebuyergroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78e6312d7f26fe699b1c467d21980ce7e0336f895368ecb760d407ee7b4aca40
products:
  - Salesforce Platform
---
# WebStoreBuyerGroup

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyerGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** BuyerGroup
- **Relationship type:** relationship
- **Refers to:** [BuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroup.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Store Buyer Group.

### WebStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** WebStore
- **Relationship type:** masterdetail
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WebStoreBuyerGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 56.0.

