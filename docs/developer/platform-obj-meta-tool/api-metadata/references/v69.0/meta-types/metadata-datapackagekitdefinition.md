---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ff4922c3847e599280cb8344fd8a00bf4e6a8367b11f40076796209038e7393
title: DataPackageKitDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datapackagekitdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datapackagekitdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6507e60b889df91fa5c865105db06b9cd43522c56483dcefdd3845698923d730
products:
  - Salesforce Platform
---

# DataPackageKitDefinition

Represents the top-level data kit container definition. Content objects can be added after the data kit is defined.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataPackageKitDefinition` components have the suffix `.dataPackageKitDefinition` and are stored in the `dataPackageKitDefinitions` folder.

## Version

Introduced in API version 53.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### dataKitSource

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The data source in the updated data kit.

### dataKitType

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The type of data kit created. Valid values are:

- Default
- Sandbox

### dataSpaceDefinitionDevName

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Data space name used to create the data kit.

### deploymentOrder

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Deployment order of components that are added to the data kit.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the data kit.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the application. This name contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### isDeployed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the data kit content is deployed.

### isEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the data kit is enabled.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label that identifies the AI application throughout the Salesforce user interface.

### useDeterministicNaming

- **Type:** boolean
- **Required:** No

### versionNumber

- **Type:** double
- **Required:** No
- **Description:** Auto incremented version number.

## Declarative Metadata Sample Definition

The following is an example of a DataPackageKitDefinition component.

```
<DataPackageKitDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <developerName>SalesforceCRM</developerName>
    <isDeployed>false</isDeployed>
    <isEnabled>false</isEnabled>
    <masterLabel>SalesforceCRM</masterLabel>
    <versionNumber>1.0</versionNumber>
</DataPackageKitDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>SalesforceDataKit</fullName>
    <types>
        <members>SalesforceCRM</members>
        <name>DataPackageKitDefinition</name>
    </types>
    <types>
        <members>Admin</members>
        <name>Profile</name>
    </types>
    <version>53.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

