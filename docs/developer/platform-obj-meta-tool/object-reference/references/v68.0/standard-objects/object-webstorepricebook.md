---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab3fd7a1e80ff7bcc8b9aa744c772c7fc1c5089ceceaf6ab04621bff1c9cca0c
title: WebStorePricebook
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-webstorepricebook.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstorepricebook.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5a238be2a2bf39107215a57cc217d6c641029b9f80db8b293f52d6c5e60fba2
products:
  - Salesforce Platform
---
# WebStorePricebook

Represents a store price book used in Lightning B2B Commerce.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only if the B2B Commerce license is enabled.

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether the WebStorePricebook is active (`true`) or not (`false`). Default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the store price book record.

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the price book assigned to the store.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### WebStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the store assigned to the price book.
- **Relationship name:** WebStore
- **Relationship type:** masterdetail
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

## Usage

Use the WebStorePricebook object to assign price books to a store. When you assign a price book to a web store, any buyer who has access to the store can price products from the assigned price books. When a store or buyer has multiple price book assignments, including prices to the same product, the price is determined by the pricing strategy of the store.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WebStorePricebookFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

