---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f57de5e4a2d4b74916d2f431c93d4828b44588c06deaac893ba351318ae81c5
title: DataPackageKitObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datapackagekitobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datapackagekitobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04f2e5c104d65fbcd77e58d7b2d9382edfcda70632751726c7f1ec663b4eb229
products:
  - Salesforce Platform
---

# DataPackageKitObject

Represents the object in Data Kit Content Object. These objects are added inside the data kit.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataPackageKitObject` components have the suffix `.DataPackageKitObject` and are stored in the `DataPackageKitObjects` folder.

## Version

DataPackageKitDefinition components are available in API version 53.0 and later.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label that identifies the AI application throughout the Salesforce user interface.

### parentDataPackageKitDefinitionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the data kit definition

### referenceObjectName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the data kit content.

### referenceObjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The type of the content object in the data kit.

## Declarative Metadata Sample Definition

The following is an example of a DataPackageKitDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataPackageKitObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>CRM</masterLabel>
    <parentDataPackageKitDefinitionName>CRM</parentDataPackageKitDefinitionName>
    <referenceObjectName>CRM</referenceObjectName>
    <referenceObjectType>DLO</referenceObjectType>
</DataPackageKitObject>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>SalesforceDataKit</fullName>
    <types>
        <members>CRM</members>
        <name>DataPackageKitObject</name>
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

