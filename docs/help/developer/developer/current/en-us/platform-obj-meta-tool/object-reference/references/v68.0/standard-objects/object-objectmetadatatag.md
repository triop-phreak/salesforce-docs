---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f44783280e43572703aa1b1878b081d9674bcf91bb48bfa4dce9037e5921290f
title: ObjectMetadataTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-objectmetadatatag.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectmetadatatag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a94b29ae3352c107567e5bcd9af1e99b6d700d1ea1c51e99b069d5c5e50a410d
products:
  - Salesforce Platform
---
# ObjectMetadataTag

Represents a meta tag for a store page. Meta tags in HTML documents provide structured data used by search engines for ranking and to show content in search results.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### Language

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The language of the page meta tag.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the page meta tag.

### RecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the product or product category with which this record is associated.

This is a polymorphic relationship field.
- **Relationship name:** Record
- **Relationship type:** polymorphic
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### TagType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of the page meta tag.
- **Possible values:**
  - **Description** — Description — Meta Description
  - **Title** — Title — Title Tag

### Value

- **Type:** textarea
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The value of the page meta tag. This value populates the HTML tag. For example, a meta tag with a `Type` of `Title` and a `Value` of `GoBrew Espresso` renders the HTML `<title>GoBrew Espresso</title>` for the page.

