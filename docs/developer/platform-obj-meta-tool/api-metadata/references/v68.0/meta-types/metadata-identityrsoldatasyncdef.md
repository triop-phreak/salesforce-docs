---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3604d86b4462fc1f68fa1327bdcbc53291037b9dd39af5c1f13d1b6e750a34b2
title: IdentityRsolDataSyncDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-identityrsoldatasyncdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-identityrsoldatasyncdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5db04ea7c3bcfdc9d1f92a6a3dbe1f841c30c03d907da90de448bef7fb90ac6c
products:
  - Salesforce Platform
---
# IdentityRsolDataSyncDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### dataspace

- **Type:** string
- **Required:** Yes

### flowDefinitionReference

- **Type:** string
- **Required:** No

### identityResolutionIdentifier

- **Type:** string
- **Required:** Yes

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### objectType

- **Type:** IntegrationDataObjectType (enumeration of type string)
- **Required:** Yes

### processorRecordIdentifier

- **Type:** string
- **Required:** No

### processorType

- **Type:** IntegrationDataProcessorType (enumeration of type string)
- **Required:** No

### status

- **Type:** IntegrationDataStatus (enumeration of type string)
- **Required:** Yes

