---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93ee2594ac177360917a0fc65fc9eb59c7f46acce8f30e7ae0738358bff0dc61
title: CategoryNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-categorynode.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-categorynode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6377349fd5dd68f19a61f20e7691d7afb524c8b57e89befa2ab9c0412db2e149
products:
  - Salesforce Platform
---

# CategoryNode

Represents a tree of Solution categories.

## Version

Introduced in API version 7.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- - Customer Portal users can't access this object.
- Attempting to delete a CategoryNode that has children (referred by CategoryNode.Parent), or is referred to elsewhere, causes a failure.

## Fields

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the category node.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the parent of this node, if any.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [CategoryNode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-categorynode.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates the sort order of child CategoryNode objects.

### SortStyle

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the sort order is alphabetical or custom.

## Usage

A CategoryNode defines a category of solutions. In the user interface, you can edit category definitions from Setup by entering `Solution Categories` in the `Quick Find` box, then selecting **Solution Categories**.

