---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e4d1aa9f07958bf70e83ebeb0c4fa8d1a8b8bfb05e67a60632f84e035dc9314
title: CategoryData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-categorydata.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-categorydata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16dec2e0723c2c976f09f385e27b52fcfd1ce9e176aec1a6673ae5f21e50167e
products:
  - Salesforce Platform
---

# CategoryData

Represents a logical grouping of Solution records.

## Version

Introduced in API version 7.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### CategoryNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the CategoryNode associated with the solution.
- **Relationship name:** CategoryNode
- **Relationship type:** relationship
- **Refers to:** [CategoryNode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-categorynode.html)

### RelatedSobjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the solution related to the category.
- **Relationship name:** RelatedSobject
- **Relationship type:** relationship
- **Refers to:** [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html)

## Usage

This object allows you to assign one or more categories to a Solution. It is an intermediate data table with two foreign keys that defines the relationship between a CategoryNode and a Solution record.

CategoryData has two foreign keys:

- The first foreign key, `CategoryNodeId`, refers to the ID of a CategoryNode.
- The other foreign key, `RelatedSobjectId`, refers to a Solution ID.

This is a many-to-many relationship, so there can be multiple rows returned with a `CategoryNodeId`. A Solution can be associated with multiple categories.

