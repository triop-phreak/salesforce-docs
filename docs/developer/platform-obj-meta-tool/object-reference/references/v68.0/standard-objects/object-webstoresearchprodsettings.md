---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e4c0cc10a1c71471508770e6b7a2c9da1ab9c5b597bc01d4222ec1e7e0a3470
title: WebStoreSearchProdSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-webstoresearchprodsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstoresearchprodsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84fb1b228d14ab97106ae3778aa09712d4cc6a10df34f86de0ed81a9aab353e5
products:
  - Salesforce Platform
---
# WebStoreSearchProdSettings

Search settings for a WebStore product search.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have a B2B Commerce or D2C Commerce commerce license to create a web store.

## Fields

### CurrencyIsoCode

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** ISO code for the store’s currency.
- **Possible values:**
  - **USD** — U.S. Dollar (default)
- **Default value:** USD

### IsExcludedFromSearch

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the product is excluded from searches.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the search settings for the WebStore product search.

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the product to search.

This field is a relationship field.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### WebStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Webstore to search.

This field is a relationship field.
- **Relationship name:** WebStore
- **Relationship type:** relationship
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WebStoreSearchProdSettingsChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

