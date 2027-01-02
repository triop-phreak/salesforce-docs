---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e3568568a0922371ee726892c61ce35a67c243ae35447845644a1ea09f37e65
title: LocWaitlistMsgTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-locwaitlistmsgtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locwaitlistmsgtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 247d34758add9682a64240878237744c04a33d61dac0fc76b0db01c20bfd9be5
products:
  - Salesforce Platform
---
# LocWaitlistMsgTemplate

Represents a junction object connecting LocationWaitlist to MessagingTemplate.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date on which the record was last viewed.

### LocationWaitlistId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference to the LocationWaitlist record.

### MessagingTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference to the MessagingTemplate record.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of this record.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the owner for this record.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the queue.
- **Possible values:**
  - **approaching** — In Progress
  - **confirmation** — Confirmed
  - **inactive** — Inactive
  - **ready** — Ready
  - **removed** — Removed

