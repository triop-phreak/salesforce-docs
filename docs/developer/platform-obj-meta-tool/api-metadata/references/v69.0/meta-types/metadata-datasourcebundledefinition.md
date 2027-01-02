---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2113ec9bba4ef2490e7375b30d7f2873959d0609e243c6defc5c611ef4cc5284
title: DataSourceBundleDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datasourcebundledefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datasourcebundledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5af69a7cdfc631ee027763993d3155a44e9a97099870c1cf2a51bf82d4bd0917
products:
  - Salesforce Platform
---

# DataSourceBundleDefinition

Represents the bundle of streams that a user adds to a data kit.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataSourceBundleDefinition` components have the suffix `.dataSourceBundleDefinition` and are stored in the `dataSourceBundleDefinitions` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

You need permission to access this object.

## Fields

### bundleVersion

- **Type:** int
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates the version of the bundle.

### dataPlatform

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates the connector type that the streams in the bundle belong to.

### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A description of the associated data source bundle.

### icon

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** The icon used in the deployment flow.

### isMultiDeploymentSupported

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the bundle can be deployed multiple times or not. Default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates the name of the bundle.

## Declarative Metadata Sample Definition

The following is an example of a DataSourceBundleDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataSourceBundleDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataPlatform>Salesforce_Sales_and_Service_Cloud</dataPlatform>
    <isMultiDeploymentSupported>true</isMultiDeploymentSupported>
    <bundleVersion>1</bundleVersion> 
    <masterLabel>b2</masterLabel>
</DataSourceBundleDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<types>
      <members>b2</members>
      <name>DataSourceBundleDefinition</name>
</types>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

