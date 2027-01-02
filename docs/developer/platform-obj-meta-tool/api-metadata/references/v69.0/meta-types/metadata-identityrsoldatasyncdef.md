---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46cbb07230f872f46b5936326ec317472eb92917c8b3d5b0848b35e0c64a4455
title: IdentityRsolDataSyncDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-identityrsoldatasyncdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-identityrsoldatasyncdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba556be63bfc691532d1836d5fa6afd15216965ec04891a7ad3cde01de544a77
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

