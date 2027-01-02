---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bca9cb14a3d1998d39ed37301f17ac52dd971416ccb238897f5c94f5232f2c11
title: RecordAlertCategoryLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/sforce-api-objects-recordalertcategorylocalization.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-recordalertcategorylocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcce5b00837f7e3c410620c5ce0bafa83d48160ff07960f26d7b9bb491af9eb9
products:
  - Industry Solutions
---

# RecordAlertCategoryLocalization

Represents the translated label of a RecordAlertCategory metadata type. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

- Your organization must be using Enterprise, Performance, Unlimited, or Developer edition.
- Translation Workbench and data translation must be enabled in your org.
- To view this object, you must have the “View Setup and Configuration” permission.

## Fields

### Language

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort
- **Description**: The language the RecordAlertCategory label is translated to.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix of the RecordAlertCategory.

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the RecordAlertCategory.

  This field is a relationship field.

- **Relationship Name**: Parent
- **Relationship Type**: Lookup
- **Refers To**: RecordAlertCategory

### Value

- **Type**: textarea
- **Properties**: Create, Filter, Sort, Update
- **Description**: The translated label of the RecordAlertCategory.
