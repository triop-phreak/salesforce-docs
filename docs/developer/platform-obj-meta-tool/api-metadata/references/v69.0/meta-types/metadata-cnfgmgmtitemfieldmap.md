---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa945e52b16a8bce4aab98621c52d1a43f9445b1a77e1a3ef292843cd12b4e89
title: CnfgMgmtItemFieldMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-cnfgmgmtitemfieldmap.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgmgmtitemfieldmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29c39863eea3ec656c4aa2fcb68d5bf9e4eb808771645c54521601becadecc46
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

