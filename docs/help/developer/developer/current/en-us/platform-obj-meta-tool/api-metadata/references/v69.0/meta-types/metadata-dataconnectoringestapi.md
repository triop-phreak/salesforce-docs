---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1092ffb30c3dfc22f2502a931f34a777e879a4a09a30170ad5985e824c08fae3
title: DataConnectorIngestApi
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dataconnectoringestapi.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataconnectoringestapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59e244ba03f81b05293a12025bc1f9273eb4ba2788d77ca5f41ea798c9d02c86
products:
  - Salesforce Platform
---

# DataConnectorIngestApi

Represents the connection information specific to Ingestion API.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DataConnectorIngestApi components have the suffix `.dataConnectorIngestApi` and are stored in the `dataConnectorIngestApis` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

You must have the CustomizeApplication user permissions to access the DataConnectorIngestApi type.

## Fields

### alias

- **Type:** string
- **Required:** No

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

UI label of the Ingestion API Connector.

### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the Ingestion API Connector.

## Declarative Metadata Sample Definition

The following is an example of a DataConnectorIngestApi component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataConnectorIngestApi xmlns="http://soap.sforce.com/2006/04/metadata">
    <sourceName>CONNECTOR NAME</sourceName>
    <masterLabel>CONNECTOR NAME</masterLabel>
</DataConnectorIngestApi>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataConnectorIngestApi xmlns="http://soap.sforce.com/2006/04/metadata">
    <sourceName>MyConnector</sourceName>
    <masterLabel>MyConnector</masterLabel>
</DataConnectorIngestApi>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

