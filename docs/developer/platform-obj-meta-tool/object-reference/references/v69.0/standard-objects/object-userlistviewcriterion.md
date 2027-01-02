---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ada80d0ad21d064f313fafeafbb16afef8d2594d43e7dd5b54cc84afeba17cb
title: UserListViewCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userlistviewcriterion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlistviewcriterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 232e0c68e263f767a5f3b22c60b9ec38cc4b345d43e45dd21576d21147834369
products:
  - Salesforce Platform
---
# UserListViewCriterion

Represents the criterion for a user’s customized list view. The criterion consists of the filters or sort order a user added to a list view for the Salesforce Mobile app.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ColumnName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### Operation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update

### UserListViewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** UserListView
- **Relationship type:** masterdetail
- **Refers to:** [UserListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlistview.html)

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

