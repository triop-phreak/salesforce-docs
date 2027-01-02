---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05d923590ee91345057e45c143f7b74d79db7063d904bf2f1aa82e32e55324e6
title: CnfgItmTypCmplCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-cnfgitmtypcmplcond.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitmtypcmplcond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5da1b44bb0672ee70da32e1cccd3fedf899b6e8d1465bae1ceadbae3305a820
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

