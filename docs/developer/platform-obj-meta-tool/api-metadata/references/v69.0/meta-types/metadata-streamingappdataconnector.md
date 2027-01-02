---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 178412b6bf2e2167dd341ba01eb70b83678fae14122901d1439ac26eb8bcf2f9
title: StreamingAppDataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-streamingappdataconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-streamingappdataconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd5fd1c9cd905318bd9f0c781e256d4dc7dd9970e73f268bbed9d44013d6283d
products:
  - Salesforce Platform
---
# StreamingAppDataConnector

Represents the connection information specific to Web and Mobile Connectors.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

StreamingAppDataConnector components have the suffix `.streamingAppDataConnector` and are stored in the `streamingAppDataConnectors` folder.

## Version

Introduced in API version 55.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### alias

- **Type:** string
- **Required:** No

### appIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique app identifier (UUID).

### connectorParameters

- **Type:** StreamingAppDataCnctrParm[]
- **Required:** No

### dataConnectorType

- **Type:** DataConnectorType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The value of the field is restricted to `SteamingApp`.
- **Possible values:**
  - **DataCloud**
  - **StreamingApp**

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The display name of the connector.

### streamingAppDataConnectorType

- **Type:** StreamingAppDataConnectorType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of connector.
- **Possible values:**
  - **MobileApp**
  - **WebApp**

## Declarative Metadata Sample Definition

The following is an example of a StreamingAppDataConnector component.

```
<?xml version="1.0" encoding="UTF-8"?>
<StreamingAppDataConnector xmlns="http://soap.sforce.com/2006/04/metadata">
    <appIdentifier>61826b62-6b90-49ff-8259</appIdentifier>
    <dataConnectorType>StreamingApp</dataConnectorType>
    <masterLabel>My Web Application</masterLabel>
    <streamingAppDataConnectorType>WebApp</streamingAppDataConnectorType>
</StreamingAppDataConnector>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyPackage</fullName>
    <namespacePrefix>ns1</namespacePrefix>
    <types>
        <members>My_Web_Application_Behavioral_Events_F4DA8759</members>
        <name>DataStreamDefinition</name>
    </types>
    <types>
        <members>My_Web_Application_61826b62_6b90_49ff_8259</members>
        <name>ExternalDataConnector</name>
    </types>
    <types>
        <members>My_Web_Application_61826b62_6b90_49ff_8259</members>
        <name>StreamingAppDataConnector</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

