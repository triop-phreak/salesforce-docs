---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5a44db8a6713c5c5f4e16b7a9ba12fda1a8b1ee0b6456e531a080427e0990fb
title: LifeSciConfigCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-lifesciconfigcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lifesciconfigcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c935e94e110ee35007603fb5b996babffb8c17fe0272b6e6e38fcd2482501fc
products:
  - Salesforce Platform
---
# LifeSciConfigCategory

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LifeSciConfigCategory components are stored in the **lifeSciConfigCategories** directory. Files use the **.lifeSciConfigCategory** file extension.

## Fields

### category

- **Type:** LifeSciConfigCategoryType (enumeration of type string)
- **Required:** Yes

### categoryLabel

- **Type:** string
- **Required:** No

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### type

- **Type:** LifeSciCategoryType (enumeration of type string)
- **Required:** No

