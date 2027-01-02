---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e7f0d014d77b9c67fb8b3b80f304d8e78426948763862b328c1be54a3709a8b
title: IconDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-icondefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-icondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b5160bd233ca2a9aaa6aead6305d728695e02c12c60daf0a6104d08cb312373
products:
  - Salesforce Platform
---

# IconDefinition

Represents an icon, such as used for a tab.

**note:** In API version 45.0 and later, only users with the “ViewSetup and Configuration” permission can access IconDefinition.

## Version

Introduced in API version 43.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Fields

### ContentType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The tab icon’s content type, for example, `image/png`.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### Height

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Height of the icon in pixels. If the icon content type is SVG, the `Height` and `Width` values are not used.

### TabDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The ID of the tab this definition belongs to. Defaults to null.

### Theme

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user interface theme this definition is associated with.

### Url

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The fully qualified URL for this icon. The default icon is a cloud.

### Width

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The icon’s width in pixels. If the icon content type is SVG, the `Height` and `Width` values are not used.

