---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e875a987bc37b52fc4c3acd438bec51cba62ad0d133e10000313d9c84c73c4c4
title: DuplicateJobDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-duplicatejobdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejobdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcc9b155ee4b9af52f86f90c070f0991d800a915c273d4107e0a4160105c4d28
products:
  - Salesforce Platform
---

# DuplicateJobDefinition

Setup object defining a job that identifies duplicate record items globally.

This object is available in API versions 42.0 and later.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the user who created a duplicate job.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language in the user’s personal settings.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label of the duplicate job.

### SobjectSubtype

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The object subtype. Valid values are `Person Account` or `None`.

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The object type: account, contact, or lead.

