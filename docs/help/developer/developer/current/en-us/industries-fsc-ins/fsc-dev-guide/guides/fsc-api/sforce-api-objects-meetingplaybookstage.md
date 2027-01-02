---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52234af0b2c40f70274f88c56ad7efe12d7225b9ec65710f7ebee14e2cde92e8
title: MeetingPlaybookStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-meetingplaybookstage.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-meetingplaybookstage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47d723669f22ce98882341ffb49950f99665a8d6d7e4b4019d98bb797fdf29aa
products:
  - Financial Services
---

# MeetingPlaybookStage

Represents a stage in a meeting playbook, created from a meeting playbook definition stage. Defines the stage position, action, and prompts available at the stage. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActionPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The action plan that was created or updated from this meeting playbook stage.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### MeetingDetails

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The meeting notes for this meeting playbook stage.

### MeetingDetailsAiGenerated

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The AI-generated content for the meeting playbook stage.

### MeetingDetailsExternalNotes

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The external meeting notes.

### MeetingDetailsLastModById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the User who last updated this record.

### MeetingDtlLastModDttm

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when a user last modified this record.

### MeetingPlaybookDefStageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The stage in a meeting playbook definition. Defines the stage position, action, and prompts available at the stage.

### MeetingPlaybookId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The meeting playbook created from a meeting playbook definition. Specifies the sequence of stages and drives execution for the meeting.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the meeting playbook stage.
