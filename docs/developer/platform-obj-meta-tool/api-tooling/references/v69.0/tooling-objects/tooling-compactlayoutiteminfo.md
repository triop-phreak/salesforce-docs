---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 678fec9d93f6ade8a90bfbaa8bd57c2f0a82de934ce6fb87416d89c0257f4e91
title: CompactLayoutItemInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-compactlayoutiteminfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-compactlayoutiteminfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 635b8b60a98beda74c685f940952ed0dd9513420acdfa781b3ab534a21e2f2bb
products:
  - Salesforce Platform
---
# CompactLayoutItemInfo

Represents a field selected for a compact layout, and the order of that field in the compact layout.

## Version

Introduced in API version 32.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Limitations

SOQL Limitations

SOSL Limitations

## Fields

### CompactLayoutInfoId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the compact layout associated with this field.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This field reserved for future use. Do not use.

### FieldDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required. ID of this field.

### SortOrder

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The order of the field in the compact layout. `1` is first.

