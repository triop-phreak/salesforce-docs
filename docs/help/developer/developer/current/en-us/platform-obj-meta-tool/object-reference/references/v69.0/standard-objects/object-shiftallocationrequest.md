---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13e792e68452ecc3c886d865a0d143f93df390d4f7ef95019ae2fff96845b7c1
title: ShiftAllocationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shiftallocationrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftallocationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce7da0191190b154cf1151bae70d7a389e54487eb6b81b08f51df86f76d8895f
products:
  - Salesforce Platform
---
# ShiftAllocationRequest

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovalStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### CurrentAssigneeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** CurrentAssignee
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Shift Allocation Request.

### RequestType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### RequestingAssigneeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** RequestingAssignee
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### ShiftId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Relationship name:** Shift
- **Relationship type:** masterdetail
- **Refers to:** [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShiftAllocationRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ShiftAllocationRequestFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

