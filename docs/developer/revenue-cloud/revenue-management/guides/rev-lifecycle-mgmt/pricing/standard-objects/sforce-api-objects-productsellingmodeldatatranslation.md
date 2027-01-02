---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43ec66bfcce308766d928bce157d0b6316a93e001c7b4594456e640e23e35328
title: ProductSellingModelDataTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-productsellingmodeldatatranslation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productsellingmodeldatatranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f19c073114741a79e13a23d9639d4c50dfa6e36ecba977398bc0997db890860
products:
  - Revenue Cloud
---

# ProductSellingModelDataTranslation

Represents the translated values of the data stored within the ProductSellingModel record’s fields. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

-   Your organization must be using Enterprise, Unlimited, or Developer edition.
-   Translation Workbench and data translation must be enabled in your org.
-   To view this object, you must have the “View Setup and Configuration” permission.

## Fields

### IsOutOfDate

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the translation is out-of-date (`true`) or current (`false`). A translation is out-of-date if the parent Product2 record is updated after the last translation was filed.

### Language

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The language for these translated values.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The translated value for the ProductSellingModel record name. This field is required to translate the text in other fields.

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the ProductSellingModel record associated with the data that’s being translated.

This field is a relationship field.

-   **Relationship Name**: Parent
-   **Relationship Type**: Lookup
-   **Refers To**: ProductSellingModel

## Usage

Use this object to translate the data stored in a ProductSellingModel record into the different languages supported by Salesforce. If data translation is enabled for custom fields on the ProductSellingModel object, additional ProductSellingModelDataTranslation fields exist for translating the data contained within those fields.

You can’t use a custom external id field in an upsert call for a ProductSellingModelDataTranslation object.

