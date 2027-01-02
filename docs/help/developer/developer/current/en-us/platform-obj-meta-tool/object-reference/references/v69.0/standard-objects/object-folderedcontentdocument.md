---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af16ae7358205b3f2727b0251b77d248b605e89a5697ed45da26ad7bd1f16316
title: FolderedContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-folderedcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-folderedcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab6a25e38b6c0640a678a12cb2e49e8f40acfe8cb45b0630eb98ded7e19ebf6e
products:
  - Salesforce Platform
---
# FolderedContentDocument

Represents the relationship between a parent and child ContentFolderItem in a ContentWorkspace.

## Version

Introduced in API version 35.0.

## Supported Calls

`describeSObjects()`

## Fields

### ContentDocumentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the ContentDocument that can be in a folder.

This is a relationship field.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### ContentSize

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The size of the document in bytes for files smaller than 2 GB.

In API version 66.0 and later, we recommend that you use the `ContentSizeLong` field even for documents smaller than 2 GB.

### ContentSizeLong

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The size of the document in bytes up to 10 GB.

### FileExtension

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** File extension of the ContentDocument.

### FileType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** File type of the ContentDocument.

### IsFolder

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that the FolderedContentDocument is a folder, rather than a file.
- **Default value:** false

### ParentContentFolderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the ContentFoldr the ContentDocument resides in.

This is a relationship field.
- **Relationship name:** ParentContentFolder
- **Relationship type:** relationship
- **Refers to:** [ContentFolder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolder.html)

### Title

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the file or folder in a ContentFolder.

