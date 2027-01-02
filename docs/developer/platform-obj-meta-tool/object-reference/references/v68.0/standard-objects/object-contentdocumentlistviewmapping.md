---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1686523dc228d078b268d105df0ae0c6ab8361cfd7f7a56bcd94abab29cd042f
title: ContentDocumentListViewMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contentdocumentlistviewmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocumentlistviewmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aebe34c32caf2f94fde8aa213786dc82ed39384d50ebb599a069288b0d367295
products:
  - Salesforce Platform
---
# ContentDocumentListViewMapping

Represents an association between a ListView and a Quip ContentDocument. Applies to Quip file types only. Maintains the mapping between a list view and Quip document when the list view is exported to a newly created Quip document.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To use this object, the Files Connect and Quip permissions must be enabled in the org.
- To insert and update this object through the API, the QuipMassAction gater permission must also be enabled.

## Fields

### ContentDocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the document.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### ListViewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the list view associated with the document.
- **Relationship name:** ListView
- **Relationship type:** relationship
- **Refers to:** [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the document.

## Usage

ContentDocumentListViewMapping is used primarily by the Quip list view integration feature. Only Quip file types (Quip sheets and docs) are supported. The ContentDocumentId field must point to a Quip file.

