---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb0c0c5e80625202cdafb03e2ec14527d2e6a56af8b60e3a07d5983e58fa03c4
title: UserWorkListItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userworklistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userworklistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d2312a41ee7f7fc0459d03ccaae5c16071f89746491c135cd58cb20a518085a
products:
  - Salesforce Platform
---
# UserWorkListItem

Represents an individual work item in the My List tab for Sales Engagement users.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### PriorityOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The order of the item in the list.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the related record.

### UserWorkListId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related work list.

