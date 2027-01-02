---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 446fe860c28e0c60d68431a580deb76d6d91323afaf179868a33bf50f680eff3
title: IconDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-icondefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-icondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11f132631d001ae59336a5910b3101d20c8ba6afbbcbaa363b1856304bc920ed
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

