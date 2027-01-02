---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9efeeef85e185f49626f2936f9e509ef4f4e1077c6bb49a75eec537f21a8c803
title: WebAppRelatedContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webapprelatedcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webapprelatedcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f19a40d52b7b276392478d7d635656d0fe3653e7e9473de604c8965c76dbfa83
products:
  - Salesforce Platform
---
# WebAppRelatedContent

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AppApiName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort

### AppNamespace

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort

### ContentOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ContentOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ManagedContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### RouteHash

- **Type:** string
- **Properties:** Create, Filter, Group, Sort

