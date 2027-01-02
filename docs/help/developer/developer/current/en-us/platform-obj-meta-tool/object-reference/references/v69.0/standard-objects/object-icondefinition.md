---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1dc9bff58cf0003012818ae61b8f9a8578b2238b49a7165853150d24cbd3645
title: IconDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-icondefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-icondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc554c8cddf1ce1fcc80fa4b95e8fa767c604c9ac835206f495e6c9efc5ec995
products:
  - Salesforce Platform
---
# IconDefinition

Represents the icon-related metadata for a custom tab.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### ContentType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The tab icon’s content type, for example, “image/png.”

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique virtual Salesforce ID for the icon.

### Height

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The tab icon’s height in pixels. If the icon content type is an SVG type, height and width values are not used.

### TabDefinitionId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The `TabDefinition` ID.

This is a relationship field.

### Theme

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The icon’s theme.

### Url

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The fully qualified URL for this icon.

### Width

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The tab icon’s width in pixels. If the icon content type is an SVG type, height and width values are not used.

