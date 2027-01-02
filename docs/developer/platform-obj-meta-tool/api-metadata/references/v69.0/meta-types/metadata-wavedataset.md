---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b32d30f120ed67cc5e0b3c0cbb37b5bb5a5e28598d0daa8f090adbf8a868eab3
title: WaveDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-wavedataset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e13afc5c1c25afdd90f2aabdd8b2688559375ceb4ff3728c8affcfdcd3db2097
products:
  - Salesforce Platform
---
# WaveDataset

Represents the WaveDataset object in the Analytics application.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

WaveDataset components have the suffix `.wds` and are stored in the `wave` folder.

## Version

Introduced in API version 37.0.

## Fields

### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The internal name of the application.

### description

- **Type:** string
- **Required:** No
- **Description:** The dataset description that appears in the user interface.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface label name of the dataset.

### templateAssetSourceName

- **Type:** string
- **Required:** No
- **Description:** Links the dataset to the template used to create it. Null for assets not created from a template.

### type

- **Type:** string
- **Required:** No
- **Description:** The type of the dataset. Dataset types include `Default`, `Live`,`StagedData`, and `Trended`.

## Declarative Metadata Sample Definition

The following is an example of a WaveDataset component.

```
<WaveDataset>
    <application>SharedApp</application>
    <description>description</description>
    <masterLabel>datasetLabel</masterLabel>
    <type>Default</type>
</WaveDataset>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

