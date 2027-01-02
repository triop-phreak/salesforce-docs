---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dce35faafd483208a137fa24ada4b8bb8142d9fbe4f6aad4cea70f309ff1772
title: DocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-documenttype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-documenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 755607d345f133e7335cd2b54f1e53778dd2bb283d270efeee457f0c08ed60f3
products:
  - Salesforce Platform
---

# DocumentType

Represents a document type.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DocumentType components have the suffix `.documentType` and are stored in the `documentTypes` folder.

## Version

Introduced in API version 59.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the DocumentType.

### externalIdentifier

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Specifies whether the DocumentType is active.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label of the DocumentType. This internal label doesn’t get translated.

### maximumFileSize

- **Type:** int
- **Required:** No

### maximumFileUploadCount

- **Type:** int
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DocumentType component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DocumentType xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Utility_Bill</description>
    <isActive>true</isActive>
    <masterLabel>Utility_Bill</masterLabel>
</DocumentType>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DocumentType</name>
    </types>
    <version>59.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

