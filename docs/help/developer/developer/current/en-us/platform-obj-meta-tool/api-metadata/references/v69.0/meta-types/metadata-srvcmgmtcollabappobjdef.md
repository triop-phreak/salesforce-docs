---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8067ad9d3929c3ac0282b492c7911381f0d6bfbf4c77bd82aa9689e12f0b43dd
title: SrvcMgmtCollabAppObjDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-srvcmgmtcollabappobjdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-srvcmgmtcollabappobjdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fddf0fbefb9b301fcd52a84668ca42354a29d46b1bba8ba7a5749b77a65440a3
products:
  - Salesforce Platform
---
# SrvcMgmtCollabAppObjDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### collaborationChannel

- **Type:** CollabAppObjCollabAppType (enumeration of type string)
- **Required:** Yes

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### objectApiName

- **Type:** string
- **Required:** Yes

### tabName

- **Type:** string
- **Required:** Yes

### targetApplication

- **Type:** CollabAppObjTargetApplication (enumeration of type string)
- **Required:** Yes

