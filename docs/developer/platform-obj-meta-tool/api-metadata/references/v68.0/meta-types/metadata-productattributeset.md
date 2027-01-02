---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ae411344fc46a74211f335ceb4e50819f7b876fb2d4a6b5126aa7a6fc0681af
title: ProductAttributeSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-productattributeset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-productattributeset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0393d77a816300cf296bdb66c741448cd28544cb5fe2d9c837a7f150109e8d06
products:
  - Salesforce Platform
---
# ProductAttributeSet

Represents the ProductAttribute information being used as and attribute such as color_*c, size*_c .

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 54.0.

## File Suffix and Directory Location

ProductAttributeSet components are stored in the **productAttributeSets** directory. Files use the **.productAttributeSet** file extension.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A meaningful explanation of the attribute set.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** A unique name for the attribute set.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The name of the attribute set.

### productAttributeSetItems

- **Type:** [ProductAttributeSetItem[]](#productattributesetitem-type)
- **Required:** No
- **Description:** A list of ProductAttributeSetItem.

## ProductAttributeSetItem Type

### Fields

#### field

- **Type:** string
- **Required:** Yes

#### isGroupedBy

- **Type:** boolean
- **Required:** No

#### sequence

- **Type:** int
- **Required:** Yes

## Subtype

| Field Name | Field Type | Description |
| --- | --- | --- |
| `field` | string | The ID of the custom field on ProductAttribute. |
| `isGroupedBy` | boolean | Indicates if product variations are grouped by a specific attribute. Available in API version 64.0 and later. |
| `sequence` | integer | The order of the items, starting with 0. |

