---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 629731b780bcd763e04dcce49590b1f6ecfe8d331033e87d56081610d67c3f60
title: AppTabMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-apptabmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptabmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d431397d1739758ca14429328ce94640a6d409220bc167b9fd21a4e0c4d45266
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

