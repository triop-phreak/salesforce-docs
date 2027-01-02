---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48606f917095e8ddaff452ce22975de903ecf54502acda28afe32f3629d1a8eb
title: WorkTypeGroupDataTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-worktypegroupdatatranslation.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-worktypegroupdatatranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 417fc8b74497eb75c18d3c78edac28519ed41329f917fb448ebc7e13b2783521
products:
  - Scheduler
---

# WorkTypeGroupDataTranslation

Represents the translated values of the data stored within a [WorkTypeGroup](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-worktypegroup.md) record’s fields. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

-   Your organization must be using Enterprise, Performance, Unlimited, or Developer edition.
-   Translation Workbench and data translation must be enabled in your org.
-   To view this object, you must have the “View Setup and Configuration” permission

## Usage

Use this object to translate the data stored in a WorkTypeGroup record into the different languages supported by Salesforce. If data translation is enabled for custom fields on the WorkTypeGroup object, additional WorkTypeGroupDataTranslation fields exist for translating the data contained within those fields.

You can’t use a custom external id field in an upsert call for a WorkTypeGroupDataTranslation object.

**See Also**  


-   [*Salesforce Help*: Manage Objects’ Data Translations](https://help.salesforce.com/s/articleView?id=platform.ls_manage_data_translations.htm&type=5)

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The translated value for the WorkTypeGroup description.

### IsOutOfDate

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the translation is out-of-date (`true`) or current (`false`). A translation is out-of-date if the parent WorkTypeGroup record is updated after the last translation was filed.

### Language

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The language for these translated values.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The translated value for the WorkTypeGroup record name. This field is required to translate the text in other fields.

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The record ID of the WorkTypeGroup associated with the data that is being translated. This field is a relationship field.
-   **Relationship Name**: Parent
-   **Relationship Type**: Lookup
-   **Refers To**: WorkTypeGroup

