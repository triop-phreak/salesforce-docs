---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da938e3927b7d27db1e7c73ba17cf3cec6c06e3911e8cfdaee26b87f07e38122
title: ProductCategoryDataTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-productcategorydatatranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategorydatatranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 484a6b7f451c90ccd7ade460a38b278323fa1c63e1933406845e5b05fbd8e5fa
products:
  - Salesforce Platform
---
# ProductCategoryDataTranslation

Represents the translated values for the data stored within a [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.md) record’s fields.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Your organization must be using Enterprise, Performance, Unlimited, or Developer edition.
- Translation Workbench and data translation must be enabled in your org.
- To view this object, you must have the “View Setup and Configuration” permission

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The translated value for the Product Category description.

### IsOutOfDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the translation is out-of-date (`true`) or current (`false`). A translation is out-of-date if the parent ProductCategory record is updated after the last translation was filed.

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language for these translated values.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The translated value for the Product Category name.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the category being translated.

## Usage

Use this object to translate the data stored in a Product Category record into the different languages supported by Salesforce. If data translation is enabled for custom fields on the ProductCategory object, additional ProductCategoryDataTranslation fields exist for translating the data contained within those fields.

