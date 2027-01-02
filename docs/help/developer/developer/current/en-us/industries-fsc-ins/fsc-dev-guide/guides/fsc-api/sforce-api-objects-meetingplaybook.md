---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bda5b205d057f4117ce3549c370fe8052f00287ca2bdffdbfd719eece66b2c96
title: MeetingPlaybook
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-meetingplaybook.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-meetingplaybook.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45ee86af0688188585670d7327a9a9eb96ada2d7ce85cab6ff85f21203618061
products:
  - Financial Services
---

# MeetingPlaybook

Represents a meeting playbook created from a meeting playbook definition. Specifies the sequence of stages and drives execution for the meeting. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the meeting playbook.

### EventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The event associated with the playbook.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### MeetingPlaybookDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The meeting playbook definition. Specifies the structure and sequence of stages used to create meeting playbooks.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the meeting playbook.

### OrganizerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The user who owns or runs the meeting playbook.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user or group that owns this meeting playbook.

### RelatedRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the related record that's submitted for approval.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the meeting playbook.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [MeetingPlaybookFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [MeetingPlaybookShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.

- [MeetingPlaybookSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Feed tracking is available for the object.
