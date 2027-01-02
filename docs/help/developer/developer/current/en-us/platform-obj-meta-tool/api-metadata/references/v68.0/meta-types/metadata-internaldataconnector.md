---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b6e81f62c6e51ebc6015491b5699cc79d82efb7f50870ebb9f19a95ee212aa1
title: InternalDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-internaldataconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-internaldataconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af61466b8491b4a03d2fe86ddf0b13fb674ee0d06628bbbf4bdb1a7992ba8b49
products:
  - Salesforce Platform
---
# InternalDataConnector

For internal use only.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

InternalDataConnector components are stored in the **internalDataConnectors** directory. Files use the **.internalDataConnector** file extension.

## Fields

### alias

- **Type:** string
- **Required:** Yes

### dataConnectionStatus

- **Type:** DataConnectionStatus (enumeration of type string)
- **Required:** Yes

### dataConnectorType

- **Type:** DataConnectorType (enumeration of type string)
- **Required:** Yes

### dataPlatform

- **Type:** string
- **Required:** Yes

### dataSourceTenant

- **Type:** string
- **Required:** Yes

### dataSpace

- **Type:** string
- **Required:** Yes

### externalRecordId

- **Type:** string
- **Required:** Yes

### isMetadataSync

- **Type:** boolean
- **Required:** Yes

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

