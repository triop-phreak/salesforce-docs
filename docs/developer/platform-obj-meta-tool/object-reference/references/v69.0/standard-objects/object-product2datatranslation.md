---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a953e08359f87b7f9d7941c7bc088abe0b25a1004a1eb7e1454c26feaef8ca33
title: Product2DataTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-product2datatranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2datatranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3031a785962fcb2f04408739b65720fced6fe0340c902b2db533d31368dad9a
products:
  - Salesforce Platform
---
# Product2DataTranslation

Represents the translated values of the data stored within a [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.md) record’s fields.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Your organization must be using Enterprise, Performance, Unlimited, or Developer edition.
- Translation Workbench and data translation must be enabled in your org.
- To view this object, you must have the “View Setup and Configuration” permission

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The translated value for the Product2 description.

### IsOutOfDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the translation is out-of-date (`true`) or current (`false`). A translation is out-of-date if the parent Product2 record is updated after the last translation was filed.

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language for these translated values.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The translated value for the Product2 record name. This field is required to translate the text in other fields.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The record ID of the Product2 associated with the data that is being translated.

## Usage

Use this object to translate the data stored in a Product2 record into the different languages supported by Salesforce. If data translation is enabled for custom fields on the Product2 object, additional Product2DataTranslation fields exist for translating the data contained within those fields.

You can’t use a custom external id field in an upsert call for a Product2DataTranslation object.

