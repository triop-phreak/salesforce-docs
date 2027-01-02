---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d01ea280ef26b85932273c92c98fa07cca36ded0a2c45f4de07f72822674b8f
title: CnfgItemAttrDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-cnfgitemattrdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitemattrdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93ca330de56f38f950dbe593590d546ec96350cd58fc62fa4dbde3fbde5f5664
products:
  - Salesforce Platform
---

# CnfgItemAttrDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### cnfgItemAttrPicklistDef

- **Type:** string
- **Required:** No

### cnfgItemTypeColumnName

- **Type:** string
- **Required:** No

### dataType

- **Type:** CIAttributeDataType (enumeration of type string)
- **Required:** Yes

### displayName

- **Type:** string
- **Required:** Yes

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isFilterable

- **Type:** boolean
- **Required:** No

### isHidden

- **Type:** boolean
- **Required:** No

### isMain

- **Type:** boolean
- **Required:** No

### isRequired

- **Type:** boolean
- **Required:** No

### isUsedForCorrelation

- **Type:** boolean
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### matchingType

- **Type:** CnfgItemAttrDefMatchingType (enumeration of type string)
- **Required:** No

### referenceObject

- **Type:** string
- **Required:** No

