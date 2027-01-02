---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bb7aa03d20532782298089278a3ff23ecf298a347858b4289e2baaf70241684
title: AppTabMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptabmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptabmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d392df618624c257edadb9aab2b58a63d26648dd8b465d49051ebcd940e208cc
products:
  - Salesforce Platform
---

# AppTabMember

Represents the list of tabs for each of the available apps.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### AppDefinitionId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The ID of the `AppDefinition` object.

This is a relationship field.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique virtual Salesforce ID for the color.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number used to sort this tab in the application.

### TabDefinitionId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The ID of the `TabDefinition` object.

This is a relationship field.

### WorkspaceDriverField

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Refers to the workspace mapping in the `CustomApplication` Metadata API object.

