---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39f5771e70091cef15efd1c670e6ec6b34378ecd9f8d90faeaa4c3bc2f302ad3
title: ActvPfrmDataConnectorS3
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-actvpfrmdataconnectors3.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actvpfrmdataconnectors3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05acac3ccd0ab85bc97e1f9a4158cf67c95663395bdb61ecfcb18171b1154abe
products:
  - Salesforce Platform
---

# ActvPfrmDataConnectorS3

Represents the Amazon S3 bucket name and export directory.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActvPfrmDataConnectorS3 components have the suffix `.actvPfrmDataConnectorS3` and are stored in the `actvPfrmDataConnectorS3s` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### bucketName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The Amazon S3 bucket name.

### exportDirectory

- **Type:** string
- **Required:** Yes
- **Description:** This is an optional field that is reserved for internal use.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The display name of ActvPfrmDataConnectorS3.

## Declarative Metadata Sample Definition

The following is an example of an ActvPfrmDataConnectorS3 component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ActvPfrmDataConnectorS3 xmlns="http://soap.sforce.com/2006/04/metadata">
    <bucketName>MyS3Bucket</bucketName>
    <exportDirectory>Output</exportDirectory>
    <masterLabel>S3Connector</masterLabel>
</ActvPfrmDataConnectorS3>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyActivationPlatform</fullName>
    <types>
        <members>APlatform</members>
        <name>ActivationPlatform</name>
    </types>
    <types>
        <members>S3Connector</members>
        <name>ActvPfrmDataConnectorS3</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

