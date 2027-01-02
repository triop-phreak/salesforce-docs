---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d9e5f185b2961dae7df21d83ce831fd27898eade07f6b79d86241e7288021e
title: CnfgMgmtItemFieldMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-cnfgmgmtitemfieldmap.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgmgmtitemfieldmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b170d28375af146e4046cb20a0743033b259c654b72875684013ef4bcb4bd361
products:
  - Salesforce Platform
---
# CnfgMgmtItemFieldMap

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### configItemField

- **Type:** string
- **Required:** Yes

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### objectField

- **Type:** string
- **Required:** Yes

### objectName

- **Type:** CnfgItmSyncObjectType (enumeration of type string)
- **Required:** Yes

### sequenceNumber

- **Type:** int
- **Required:** Yes

### sourceOfTruth

- **Type:** CnfgItmObjSourceOfTruthType (enumeration of type string)
- **Required:** Yes

