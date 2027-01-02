---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33892e2770214ea609e729e9139e5706582f2be5190e5bf37a8c8d0d3354ba74
title: DataConnectorS3
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dataconnectors3.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataconnectors3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9328c801e23f43ef0274d728753b89afcdb226a7a59369fea94669b2fe3a454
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

