---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cfcc909ad65d6113ffcb5ddc764b3c0b7566fee15754c612fe6aae2b475438c
title: ContentFolderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentfolderitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f00f22108bf06cadad4c9b9696eb1d8ad803a69527ea0c237f843161f7fc3ba8
products:
  - Salesforce Platform
---

# ContentFolderItem

Represents a file (ContentDocument) or folder (ContentFolder) that resides in a ContentFolder in a ContentWorkspace.

## Version

Introduced in API version 35.0.

## Supported Calls

`describeSObjects()`, `describeLayout()`, `query()`, `retrieve()`

## Fields

### ContentSize

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The size of the file or folder in bytes, when the size is smaller than 2 GB.

In API version 66.0 and later, we recommend that you use the `ContentSizeLong` field even for files smaller than 2 GB.

### ContentSizeLong

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The size of the file or folder in bytes up to 10 GB.

### FileExtension

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the file extension if the ContentFolderItem is a file.

### FileType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the type of file if the ContentFolderItem is a file.

### IsFolder

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that the ContentFolderItem is a folder, and not a file.
- **Default value:** false

### ParentContentFolderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the ContentFolder that the ContentFolderItem resides in.

This is a relationship field.
- **Relationship name:** ParentContentFolder
- **Relationship type:** relationship
- **Refers to:** [ContentFolder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolder.html)

### Title

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the file or folder.

