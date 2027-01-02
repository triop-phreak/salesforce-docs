---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59c1c2f5754e9a428bc8dc0f707153e7db9cc4122c79a0135e8c79bd508969c9
title: CollaborationGroupMemberRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collaborationgroupmemberrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroupmemberrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 792ee4c68d634c7223e6242f839e785abfb3c18b9bcde45cceacabf72fe05249
products:
  - Salesforce Platform
---

# CollaborationGroupMemberRequest

Represents a request to join a private Chatter group.

## Version

Introduced in API version 21.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CollaborationGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the private Chatter group.

This is a relationship field.
- **Relationship name:** CollaborationGroup
- **Relationship type:** relationship
- **Refers to:** [CollaborationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html)

### RequesterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user requesting to join the group; must be the ID of the context user.

This is a relationship field.
- **Relationship name:** Requester
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ResponseMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Optional message to be included in the notification email when `Status` is `Declined`.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the request. Available values are:
- **Possible values:**
  - **Accepted** — Accepted
  - **Declined** — Declined
  - **Pending** — Pending

## Usage

This object represents a request to join a private Chatter group, and can be used to accept or decline requests to join private groups you own or manage. On create, an email is sent to the owner and managers of the private group to be accepted or declined. When the `Status` is `Accepted` or `Declined`, an email is sent to notify the requester. When the `Status` is `Declined`, a `ResponseMessage` is optionally included to provide additional details.

Note the following when working with requests:

- Users with the “Modify All Data” or “View All Data” permission can view records for all groups, regardless of membership.
- A user can be a member of 300 groups. Requests to join groups count against this limit.
- `Status` can't be specified on create.
- You can only update a request when the `Status` is `Pending`.
- You can't delete or update a request with a `Status` of `Accepted` or `Declined`.

