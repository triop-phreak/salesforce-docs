---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc03bcede14c60947ba2eb1580556558b4f9d24676961b75a695f439468352f2
title: DataObjectBuildOrgTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dataobjectbuildorgtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataobjectbuildorgtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f59b671868ee38c1b10f6f17edbf77fca7b84e170f53b2a1e03c95cf8a59e566
products:
  - Salesforce Platform
---

# DataObjectBuildOrgTemplate

Represents the derived object template used to define the structure and configuration of data objects in a build organization. The object templates are added inside the data kit to deploy metadata.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataObjectBuildOrgTemplate` components have the suffix `.DataObjectBuildOrgTemplate` and are stored in the `DataObjectBuildOrgTemplate` folder.

## Version

Introduced in API version 63.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the data object build org template. This name can contain only underscores and alphanumeric characters and must be unique in your org.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the data object build org template.

### objectDevName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name of the object created from the `objectPayload` entity in the build org.

### objectPayload

- **Type:** string
- **Required:** Yes
- **Description:** Required. The serialized metadata for the entity. The build organization deserializes this payload to create the underlying metadata components.

### objectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The type of metadata entity associated with the template. Valid values are:

### templateObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the template associated with the data object build org template.

### templateVersion

- **Type:** int
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DataObjectBuildOrgTemplate component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataKitObjectTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
   <developerName xsi:nil="true" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"/>
   <entityPayload>
      {
         "dataSpaceName": "default",
         "type": "DLO",
         "developerName": "DLO_StaticCurrencyRates_Home"
      }
   </entityPayload>
   <masterLabel>StaticCurrencyRates_Home__dll</masterLabel>
   <parentDataPackageKitDefinitionName xsi:nil="true" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"/>
   <sourceObject>0viSB00000JzG05YAF</sourceObject>
   <sourceObjectType>DataSpaceMember</sourceObjectType>
   <templateVersion>1</templateVersion>
</DataKitObjectTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>StaticCurrencyRates_Home</members>
        <members>StaticCurrencyRates_Home1</members>
        <name>DataKitObjectTemplate</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

