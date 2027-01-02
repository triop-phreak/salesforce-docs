---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25fb82584a1c934a52c16797b555d5ff48cbaf77c37d7be7d1b9ce0fa48de06d
title: DataObjectSearchIndexConf
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dataobjectsearchindexconf.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataobjectsearchindexconf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e28155c3d4c21b6fe0c530e59c92440abc3ddd5a71e1a7b7a12f01e926189fc
products:
  - Salesforce Platform
---

# DataObjectSearchIndexConf

Represents the source data model object (DMO) for Search Answers and holds the search index that Search Answers uses when searching DMO records.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DataObjectSearchIndexConf components have the suffix `.dataObjectSearchIndexConf` and are stored in the `dataObjectSearchIndexConfs` folder.

## Version

Introduced in API version 63.0.

## Special Access Rules

To access this metadata type, you must have the Customize Application user permission. The Salesforce org must have a license.

## Fields

### application

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the app that the Search Answers index is associated with.

### channel

- **Type:** string
- **Required:** No
- **Description:** The search channel that the Search Answers configuration applies to.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the Search Answers configuration.

### nameFieldReference

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name field of the DMO selected as a source for Search Answers.

### objectReference

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The DMO that the Search Answers configuration applies to.

### retriever

- **Type:** string
- **Required:** No
- **Description:** The retriever that accesses the Search Answers indexed data.

### searchIndex

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the search index mapped to the DMO.

## Declarative Metadata Sample Definition

The following is an example of a DataObjectSearchIndexConf component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataObjectSearchIndexConf xmlns="http://soap.sforce.com/2006/04/metadata">
	<application>SearchAnswers</application>
	<channel>SharedIndex</channel>
	<masterLabel>SearchAnswers</masterLabel>
	<nameFieldReference>Name__c</nameFieldReference>
	<objectReference>Account__dlm</objectReference>
	<searchIndex>searchAnswersIndex</searchIndex>
</DataObjectSearchIndexConf>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
       <members>*</members>
       <name>DataObjectSearchIndexConf</name>
   </types>
   <version>63.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

