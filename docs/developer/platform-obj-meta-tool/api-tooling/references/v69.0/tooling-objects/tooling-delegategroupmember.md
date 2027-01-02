---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a518090517321ef496683455d63c447fe6e9347b63b0a2a19da362eb6a77181
title: DelegateGroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-delegategroupmember.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-delegategroupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15717da292ab39c6bb53bcf31878c83e73cd3b0c8dab877c473d05b3edcf0d84
products:
  - Salesforce Platform
---
# DelegateGroupMember

Represents users assigned to the delegate group

## Version

Introduced in API version 57.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DelegateGroupId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The id of the associated delegate group.
- **Relationship name:** DelegateGroupId
- **Relationship type:** relationship
- **Refers to:** [DelegateGroup](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-delegategroup.html)

### UserOrGroupId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The reference indicating the user id of the delegated administrator for the delegate group.

This field is a polymorphic relationship field.
- **Relationship name:** UserOrGroupId
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html), [Group](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-group.html)

  **note:** User is the only valid value for this field. Group is reserved for future development.

