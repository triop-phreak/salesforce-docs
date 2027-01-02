---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82848bb5bb8a16660266114a633d376cbf2701c95b100019fcbce3c9a803bb2c
title: MeetingPlbkStageCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-meetingplbkstagecapability.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-meetingplbkstagecapability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acce545109c19768acd0bb6704213668f9b4db4cebe8dfb556654ac26cedc7ae
products:
  - Financial Services
---

# MeetingPlbkStageCapability

Represents the execution of an action for a meeting playbook stage. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### DateProcessed

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date when the meeting playbook stage action was processed.

### ErrorMessage

-   **Type**: string
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The error message returned if this capability encountered an error during processing.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### MeetingPlaybookStageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The stage in a meeting playbook, created from a meeting playbook definition stage. Defines the stage position, action, and prompts available at the stage.

### MtgPlbkDefStgCapabilityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The link between a prompt and a meeting playbook definition stage. Specifies the prompt suggestions at the stage and the task or action.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of this meeting playbook stage capability.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The status of the capability action.

