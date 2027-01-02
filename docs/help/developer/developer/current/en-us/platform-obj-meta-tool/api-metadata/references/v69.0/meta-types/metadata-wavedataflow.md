---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01e211a29926752b45a109d468414cac073d68456d93c7f0b0a1ee0d6e37259d
title: WaveDataflow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-wavedataflow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedataflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b2b7e506c91f0be974985781ac4bdf9dc045acc0411f75a7526fcc8aa489a8f
products:
  - Salesforce Platform
---
# WaveDataflow

Represents the WaveDataflow object in the Analytics application.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

WaveDataflow components have the suffix `.wdf` and are stored in the `wave` folder.

## Version

Introduced in API version 37.0.

## Fields

### application

- **Type:** string
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** The name of the Analytics application the dataflow is connected to.

### dataflowType

- **Type:** string
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** The type of the dataflow. Supported types are `User` and `Prepared`. The default value is `User`

### description

- **Type:** string
- **Required:** No
- **Description:** The dataflow description that appears in the user interface.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The dataflow name that appears in the user interface.

## Declarative Metadata Sample Definition

The following is an example of a WaveDataflow component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WaveDataflow xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">    <content xsi:nil="true"/>
    <description>flow1</description>
    <masterLabel>flow1</masterLabel>
</WaveDataflow>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

