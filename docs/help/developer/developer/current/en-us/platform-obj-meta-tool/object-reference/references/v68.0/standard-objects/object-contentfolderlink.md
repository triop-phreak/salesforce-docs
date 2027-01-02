---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dcd11280a5f946f19a0bffff21d494daa59ded6230ce0acb6fe86ac86ee14db
title: ContentFolderLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentfolderlink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolderlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fc971f83e895528e72e525feedb54eaebf745bf574a1415dc49a2c3aa318ca3
products:
  - Salesforce Platform
---
# ContentFolderLink

Defines the association between a library and its root folder.

## Version

Introduced in API version 34.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- - Salesforce CRM Content must be enabled to access ContentFolderLink.
- ContentFolderLink is read-only in the context of a library.

## Fields

### ContentFolderId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the folder.

This is a relationship field.
- **Relationship name:** ContentFolder
- **Relationship type:** relationship
- **Refers to:** [ContentFolder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolder.html)

### EnableFolderStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 39.0
- **Description:** Indicates the status of enabling folders for the library.
- **Possible values:**
  - **C** — C — Completed folder enablement
  - **S** — S — Started folder enablement
  - **F** — F — Failed folder enablement

### ParentEntityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Name of the entity the folder hierarchy is linked to.
- **Relationship name:** ParentEntity
- **Relationship type:** relationship
- **Refers to:** [ContentWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspace.html)

