---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f77601b9b2c2ac2901027478546bd670faa0e696d0bd6327b85d9f6ec420a21c
title: DataKitObjectTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datakitobjecttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datakitobjecttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a811ab21d7f4886ba84a5e95f96461e71dc23d5b702b823253bab349601cff06
products:
  - Salesforce Platform
---

# DataKitObjectTemplate

Represents the object in Data Kit Object Template. These object templates are added inside the data kit.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataKitObjectTemplate` components have the suffix `.DataKitObjectTemplate` and are stored in the `DataKitObjectTemplate` folder.

## Version

Introduced in API version 63.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the data kit object template. This can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### entityPayload

- **Type:** string
- **Required:** No
- **Description:** A string-based JSON payload containing the metadata of a data kit component. The payload is templatized to enable variable substitution during the deployment process. Keep the compressed JSON payload under 100 KB. Data 360 automatically compresses the payload before storage. but, compression results vary depending on the structure of the data. A payload that’s under 100 KB before compression can exceed the limit after compression. If the compressed payload exceeds 100 KB, reduce the payload size or split the component.

### entityPayloadTokenMap

- **Type:** string
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the data kit object template.

### parentDataPackageKitDefinitionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The linked data kit package definition in the data kit.

### sourceObject

- **Type:** string
- **Required:** No
- **Description:** The developer name of the source object for the data kit object template.

### sourceObjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The object type of the metadata component in the data kit. Valid values are:

### templateVersion

- **Type:** int
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DataKitObjectTemplate component.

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

