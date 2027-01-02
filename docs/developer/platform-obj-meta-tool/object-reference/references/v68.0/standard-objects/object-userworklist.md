---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2a6356d02bd8e549a0c3ff695482584b3135e0dacd2654d15320503b446be91
title: UserWorkList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userworklist.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userworklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a850f218c656020261f8e8f9c904eaa623334a78e92b17c52ac0aca7e9ee1677
products:
  - Salesforce Platform
---
# UserWorkList

Represents a list of work items in the My List tab for Sales Engagement users.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the work list is active or not.

### ListType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of list, such as a call or email.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the work list.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The owner of the list.

