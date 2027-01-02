---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a2e49ac19cace27546fbb63ee84ccbbc6d28ff89e4ee38768cee6d194b53fc8
title: DataConnectorS3
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-dataconnectors3.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataconnectors3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a1caca30562e01af59483c45bbe500936e7fefd97c31b170475819001d16268
products:
  - Salesforce Platform
---
# DataConnectorS3

Represents the connection information specific to Amazon S3.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DataConnectorS3 components have the suffix s3DataConnector and are stored in the s3DataConnectors folder.

## Version

Introduced in API version 50.0.

## Special Access Rules

You need the Salesforce CustomizeApplication permission to access this object.

## Fields

### delimiter

- **Type:** string
- **Required:** No

### fileNameWildcard

- **Type:** string
- **Required:** No
- **Description:** Optional. File or Wildcard (*) to be used when finding files.

### fileType

- **Type:** string
- **Required:** No

### importFromDirectory

- **Type:** string
- **Required:** No
- **Description:** Required. Path from the directory to where files are located.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The UI name for the S3 data connector.

### s3AccessKey

- **Type:** string
- **Required:** No

### s3BucketName

- **Type:** string
- **Required:** Yes
- **Description:** Optional. The Amazon S3 Name of the Bucket.

### s3SecretKey

- **Type:** string
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DataConnectorS3 component.

```
    <?xml version="1.0" encoding="UTF-8"?>
    <DataConnectorS3 xmlns="http://soap.sforce.com/2006/04/metadata">
    <fileNameWildcard>*.csv</fileNameWildcard>
    <importFromDirectory>c360-subset-lheader/</importFromDirectory>
    <masterLabel>Person</masterLabel>
    <s3BucketName>bucketeer-aa32faea-8431-4635-8a1d-b323a2d66c7c</s3BucketName>
    </DataConnectorS3>
```

