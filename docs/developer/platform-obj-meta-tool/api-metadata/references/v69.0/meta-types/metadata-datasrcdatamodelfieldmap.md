---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27a3e4de67f9553b75d3803a2687de8427e3688ce72df2359d504a4dc995b354
title: DataSrcDataModelFieldMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datasrcdatamodelfieldmap.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datasrcdatamodelfieldmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2556aa13225771c8ddff1fecf6c00097787fd0411bd735ccaa07d141043581e
products:
  - Salesforce Platform
---

# DataSrcDataModelFieldMap

Represents the mappings between source data lake object (DLO) fields and target data model object (DMO) fields.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataSrcDataModelFieldMap` components have the suffix `.dataSrcDataModelFieldMap` and are stored in the `dataSrcDataModelFieldMaps` folder.

## Version

Introduced in API version 53.0.

## Special Access Rules

You need permissions to access this object.

## Fields

### filterApplied

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a filter is applied to a DLO-to-DMO field mapping (`true`) or not (`false`).

### filterOperationType

- **Type:** string
- **Required:** No
- **Description:** Required when filterApplied is true. The comparison operator used when filtering the DLO-to-DMO field mapping.

### filterValue

- **Type:** string
- **Required:** No
- **Description:** Required when filterApplied is true. The value used for filtering the DLO-to-DMO field mapping.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for DataSrcDataModelFieldMap, which is defined when the DataSrcDataModelFieldMap is created.

### sourceField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name of the DLO field.

### targetField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name of the DMO field.

### templateVersion

- **Type:** int
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The version number of the field mapping template.

### versionNumber

- **Type:** double
- **Required:** Yes
- **Description:** Required. The version number of the DataSrcDataModelFieldMap.

## Declarative Metadata Sample Definition

The following is an example of a DataSrcDataModelFieldMap component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataSrcDataModelFieldMap xmlns="http://soap.sforce.com/2006/04/metadata">
    <filterApplied>true</filterApplied>
    <filterOperationType>equals</filterOperationType>
    <filterValue>Active</filtervalue>
    <masterLabel>DataSrcDataModel26</masterLabel>
    <sourceField>Account1.LastModifiedDate__c</sourceField>
    <targetField>ssot__Account__dlm.ssot__LastModifiedDate__c</targetField>
    <tepmlateVersion>2</templateVersion>
    <versionNumber>1.0</versionNumber>
</DataSrcDataModelFieldMap>
```

The following is an example `package.xml` that references the previous definition.

```
<types>
        <members>DataSrcDataModel26</members>
        <name>DataSrcDataModelFieldMap</name>
</types>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

