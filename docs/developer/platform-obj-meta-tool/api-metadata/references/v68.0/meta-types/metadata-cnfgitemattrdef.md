---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc28ee52f0478dc197a29a43409fa8ffce1fb8d33d18e31ea1eaa44a7d343133
title: CnfgItemAttrDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-cnfgitemattrdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitemattrdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2dc5f8777432b78650cd75241ef45f524d1801277b44447a5119593540a7e8e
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

