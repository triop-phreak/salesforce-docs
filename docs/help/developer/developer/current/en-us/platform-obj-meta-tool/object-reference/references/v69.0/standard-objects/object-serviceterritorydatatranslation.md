---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14d280fecb3892f6e958db6225b93e74a1e01bb53f8f7bf5b4a45f6344bc70eb
title: ServiceTerritoryDataTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-serviceterritorydatatranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorydatatranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0872c19b69c4e6ece509215347dfe45b2926317bf083309a6a8800b8cd85333f
products:
  - Salesforce Platform
---
# ServiceTerritoryDataTranslation

Represents the translated values of the data stored within a [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.md) record’s fields.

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
- **Properties:** Create, Nillable,Update
- **Description:** The translated value for the ServiceTerritory description.

### IsOutOfDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the translation is out-of-date (`true`) or current (`false`). A translation is out-of-date if the parent ServiceTerritory record is updated after the last translation was filed.

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language for these translated values.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The translated value for the ServiceTerritory record name. This field is required to translate the text in other fields.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The record ID of the ServiceTerritory associated with the data that is being translated.

## Usage

Use this object to translate the data stored in a ServiceTerritory record into the different languages supported by Salesforce. If data translation is enabled for custom fields on the ServiceTerritory object, additional ServiceTerritoryDataTranslation fields exist for translating the data contained within those fields.

You can’t use a custom external id field in an upsert call for a ServiceTerritoryDataTranslation object.

