---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b28f6524f073b28e0dc1ac3ed7e6d463aff3cc2a93547291dbe1fe0694eef3a
title: ContentFolder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentfolder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dd63dd81a267d7ea3ef74c97db130fc4ecd523623368dafbcc9d8a0a6174953
products:
  - Salesforce Platform
---

# ContentFolder

Represents a folder in a content library for adding files.

## Version

Introduced in API version 34.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Salesforce CRM Content or Chatter must be enabled to access ContentFolder.
- All users with a content feature license can modify folders in their personal library.
- To modify a folder, the user must be a member of the library and have permission to modify folders.

## Fields

### FeaturedMediaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Relationship name:** FeaturedMedia
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the folder.

### ParentContentFolderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the ParentFolder.

This is a relationship field.
- **Relationship name:** ParentContentFolder
- **Relationship type:** relationship
- **Refers to:** [ContentFolder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolder.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContentFolderChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

