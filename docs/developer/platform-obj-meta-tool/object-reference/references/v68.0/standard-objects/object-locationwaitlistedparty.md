---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3643e95e24c461aca5f5a6bf2df8467e2fbac1762d148f1d8e1da6269a4535a8
title: LocationWaitlistedParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-locationwaitlistedparty.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationwaitlistedparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a48a983f97a6e9a1e206e2075447f07b8590284680685e4ce22e4cf6f8b29e8e
products:
  - Salesforce Platform
---
# LocationWaitlistedParty

Represents a specific party of people waiting in a queue.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A brief description of this queue.

### EntryDateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time a party is added to the queue.

### EstimatedWaitHours

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The estimated hours of wait time for a party.

### EstimatedWaitMinutes

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The estimated minutes of wait time for a party.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date on which the record was last viewed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the group.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the owner for this record.

### PartySize

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The size of the queued party.

### PartyStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The state of a party in the queue.
- **Possible values:**
  - **canceled**
  - **entered**
  - **exited**
  - **ready**
  - **waiting**

### SignUpDateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when a party signed up for the queue.

### WaitlistId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID for the queue.

