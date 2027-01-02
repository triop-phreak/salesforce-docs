---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a8be5dfb5636fc47307bd41903e8961c0a0c7057e66d14ea500e36f0db9537d
title: ServiceResourceDataTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-serviceresourcedatatranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourcedatatranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d454cc10ccfb253bfa1fbaa6d9d12238c87dc826646ee27d5e95aa716923189
products:
  - Salesforce Platform
---
# ServiceResourceDataTranslation

Represents the translated values of the data stored within a [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.md) record’s fields.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Your organization must be using Enterprise, Performance, Unlimited, or Developer edition.
- Translation Workbench and data translation must be enabled in your org.
- To view this object, you must have the “View Setup and Configuration” permission

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The translated value for the ServiceResource description.

### IsOutOfDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the translation is out-of-date (`true`) or current (`false`). A translation is out-of-date if the parent ServiceResource record is updated after the last translation was filed.

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language for these translated values.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The translated value for the ServiceResource record name. This field is required to translate the text in other fields.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The record ID of the ServiceResource associated with the data that is being translated.

## Usage

Use this object to translate the data stored in a ServiceResource record into the different languages supported by Salesforce. If data translation is enabled for custom fields on the ServiceResource object, additional ServiceResourceDataTranslation fields exist for translating the data contained within those fields.

You can’t use a custom external id field in an upsert call for a ServiceResourceDataTranslation object.

