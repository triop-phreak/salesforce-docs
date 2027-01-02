---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35ca7883ad70aa87a696bc15921f995247356a3a8e32c54d76e185b3f4134881
title: ContentFolderMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentfoldermember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfoldermember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28767f7d8c06c7f077a5dd1d93c7530ae2706aae19b5f0017a1eb14c20741dd1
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

