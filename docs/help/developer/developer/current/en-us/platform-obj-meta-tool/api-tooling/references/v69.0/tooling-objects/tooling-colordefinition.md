---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 426f317fd4d6a30b6b83f6bd02aef195abf3af8cc119009e946f693f9d5dce86
title: ColorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-colordefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-colordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dce3723f8319ce2fda5ff79cb5bb89c2b6d4f681f307310d92a674e21d954d8
products:
  - Salesforce Platform
---
# ColorDefinition

Represents color metadata for a tab.

**note:** In API version 45.0 and later, only users with the “View Setup and Configuration” permission can access ColorDefinition.

## Version

Introduced in API version 43.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Fields

### Color

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The color specified in web color RGB format—for example, 00FF00.

### Context

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The color context, which determines whether the color is the main color (or primary) for the tab.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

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

