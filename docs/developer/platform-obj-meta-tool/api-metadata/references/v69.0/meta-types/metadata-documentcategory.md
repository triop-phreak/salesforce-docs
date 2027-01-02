---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db09f995573abf453d656dcdc34e984293e258da084df483daf00b4170b0c5ab
title: DocumentCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-documentcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-documentcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e489997882e7935db68ad7cfa4555895418f656bcd028ed5993b16ddc34c2f1f
products:
  - Salesforce Platform
---

# DocumentCategory

Represents a document category.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DocumentCategory components have the suffix `.documentCategory` and are stored in the `documentCategory` folder.

## Version

Introduced in API version 59.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the DocumentCategory.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label of the DocumentCategory. This internal label doesn’t get translated.

## Declarative Metadata Sample Definition

The following is an example of a DocumentCategory component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DocumentCategory xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Address_Proof</masterLabel>
</DocumentCategory>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DocumentCategory</name>
    </types>
    <version>59.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

