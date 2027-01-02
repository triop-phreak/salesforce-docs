---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f38ab07040d9af05043a23c4e698eaee01c24cb505ab992cdaf2ae5d4a9245f8
title: CnfgItmTypCmplCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-cnfgitmtypcmplcond.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitmtypcmplcond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83dc40970b0ef9abe9651dc18069b4a4cd154be254d6be1ebafbdad1ac5c1709
products:
  - Salesforce Platform
---
# CnfgItmTypCmplCond

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### cnfgItemAttrDef

- **Type:** string
- **Required:** No

### cnfgItmTypCmplCrit

- **Type:** string
- **Required:** Yes

### cnfgMgmtRelationTypeDef

- **Type:** string
- **Required:** No

### componentCnfgItemTypeDef

- **Type:** string
- **Required:** No

### conditionType

- **Type:** CnfgComplianceCondType (enumeration of type string)
- **Required:** Yes

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### operator

- **Type:** CnfgComplianceCondOperator (enumeration of type string)
- **Required:** No

### parentCondition

- **Type:** string
- **Required:** No

### relatedCnfgItemTypeDef

- **Type:** string
- **Required:** No

### sequenceNumber

- **Type:** int
- **Required:** Yes

### value

- **Type:** string
- **Required:** No

