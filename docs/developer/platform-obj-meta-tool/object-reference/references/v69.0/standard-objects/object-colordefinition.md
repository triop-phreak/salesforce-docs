---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3306db1a13ac7e3862626fa62b461db8edcd72b004dd5291bc46dc75b2afd5da
title: ColorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-colordefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-colordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce21a242b4d990a8b2ed1d6dd51cdd12de67fbfcf24a8e6cec63b6f856e8c53c
products:
  - Salesforce Platform
---

# ColorDefinition

Represents the color-related metadata for a custom tab.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### Color

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The color described in web color RGB format—for example, “00FF00”.

### Context

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The color context, which determines whether the color is the main color (or primary) for the tab.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique virtual Salesforce ID for the color.

### TabDefinitionId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The `TabDefinition` ID.

This is a relationship field.

### Theme

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The icon’s theme.

