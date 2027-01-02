---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3760e43cf87c06c21fc382280273b479f21fcb5264e566fff8711bedf7f43998
title: ObjectRelatedUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-objectrelatedurl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectrelatedurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 204c7e5c5337902b47a65790661eeaee19b4412b001005209309e044b19879cc
products:
  - Salesforce Platform
---
# ObjectRelatedUrl

Represents a URL slug for a Product or Category page on a B2B Commerce or D2C Commerce LWR site, or a custom object, account, or contact page on an enhanced LWR Experience Cloud site.

**note:** When creating a query, for example, `SELECT UrlName From ObjectRelatedUrl WHERE Scope='01t'`, the `WHERE` condition must use `Id`, `UniqueIndex`, `Scope`, or `ParentId`.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Your org must have B2B Commerce or D2C Commerce license enabled for commerce use cases. ObjectRelatedUrl is available for Product2 and ProductCategory records in Commerce, and on custom object, account and contact record pages in enhanced LWR sites.

## Fields

### LanguageCode

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The combined language and locale ISO code, which controls the language of the object-related URL. The maximum length is 8 characters.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the object-related URL. This field isn’t editable.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the parent record that the `UrlName` refers to. `ParentId` can point only to Product2, ProductCategory, and custom object, account, and contact record pages.

This field is a polymorphic relationship field.

- Product2 and ProductCategory in LWR Commerce stores (available in API version 58.0 and later)
- Custom object pages on enhanced LWR sites (available in API version 60.0 and later)
- Account and contact pages on enhanced LWR sites (available in API version 61.0 and later)
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), CustomEntityDataTemplate, [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### Scope

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Helps ensure uniqueness of the UrlName field across all records with the same Scope and LanguageCode values. The maximum length is 18 characters.

### UniqueIndex

- **Type:** string
- **Properties:** Filter, idLookup, Nillable, Sort
- **Description:** Ensures uniqueness for each record within your org and creates an index for lookup. This field isn’t editable.

This field is a calculated field.

### UrlName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The URL slug for the record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ObjectRelatedUrlChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

