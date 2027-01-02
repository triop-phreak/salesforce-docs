---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb13bde6f231c867614b868b29056a71d6059a67457127d1cdb0066047dc40f3
title: UserListView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userlistview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlistview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d35aadc27567757a8c487e17da890fc52b09b95cd06b17ca4ed23ac9d49e3803
products:
  - Salesforce Platform
---
# UserListView

Represents the customizations a user made to a list view.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### LastViewedChart

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ListViewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ListView
- **Relationship type:** masterdetail
- **Refers to:** [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html)

### SobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** User
- **Relationship type:** masterdetail
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

