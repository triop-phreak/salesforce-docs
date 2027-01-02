---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e17465b3d76d61589cf63dfaa2d50a3a5ea367b4315334333c78694ed4f4c0bc
title: ContentFolderMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentfoldermember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfoldermember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 760d50d2de6515d12e3f609a1d07c5fca61998d2d3bbd7d223e39d1f5028c83a
products:
  - Salesforce Platform
---
# ContentFolderMember

Defines the association between a file and a folder.

## Version

Introduced in API version 34.0.

## Supported Calls

`describeSObjects()`, `delete()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- - Salesforce CRM Content or Chatter must be enabled to access ContentFolderMember.
- All users with a content feature license can modify folders in their personal library.
- To modify ContentFolderMember, the user must be a member of the library and have permission to modify folders.

## Fields

### ChildRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the file.

This is a relationship field.
- **Relationship name:** ChildRecord
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### ParentContentFolderId

- **Type:** reference
- **Properties:** Filter, Group, Sort, Update
- **Description:** ID of the folder the file is in.

This is a relationship field.
- **Relationship name:** ParentContentFolder
- **Relationship type:** relationship
- **Refers to:** [ContentFolder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolder.html)

