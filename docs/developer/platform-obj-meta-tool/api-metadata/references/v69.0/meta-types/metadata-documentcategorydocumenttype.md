---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a8384e79eee9101fbe251684b99cfdbe1ac66a061e4c50753923bbd4800451c
title: DocumentCategoryDocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-documentcategorydocumenttype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-documentcategorydocumenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a756b81b977999e9cdf45afc757b6de58e68b19cf8295131d7e305e98e35e98
products:
  - Salesforce Platform
---

# DocumentCategoryDocumentType

Represents the junction between a DocumentCategory and a DocumentType. Puts a DocumentType in a DocumentCategory.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DocumentCategoryDocumentType components have the suffix `.documentCategoryDocumentType` and are stored in the `documentCategoryDocumentTypes` folder.

## Version

Introduced in API version 59.0.

## Fields

### documentCategory

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label of the related DocumentCategory.

### documentType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label of the related DocumentType.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label of the DocumentCategoryDocumentType. This internal label doesn’t get translated.

## Declarative Metadata Sample Definition

The following is an example of a DocumentCategoryDocumentType component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DocumentCategoryDocumentType xmlns="http://soap.sforce.com/2006/04/metadata">
    <documentCategory>Address_Proof</documentCategory>
    <documentType>Utility_Bill</documentType>
    <masterLabel>junction1</masterLabel>
</DocumentCategoryDocumentType>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DocumentCategory</name>
    </types>
    <types>
        <members>*</members>
        <name>DocumentCategoryDocumentType</name>
    </types>
    <types>
        <members>*</members>
        <name>DocumentType</name>
    </types>
    <version>59.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

