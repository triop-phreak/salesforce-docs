---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8a8dee5e9952be200c4df1af80f94b876e0b5c62ebd0888b1320e678c1af647
title: MeetingPlaybookStageText
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-meetingplaybookstagetext.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-meetingplaybookstagetext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa16604fdbd6df97934301ddbbf3f282a6f03811f7762704876b21825c017f1d
products:
  - Financial Services
---

# MeetingPlaybookStageText

Stores AI-generated or user-authored rich text notes for each meeting stage. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Fields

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
-   **Description**: The stage in a meeting playbook, created from a meeting playbook definition stage.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An automatically generated name for this meeting playbook stage text entry.

### Text

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: Stores the text item.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Represents the text item type.

### VersionNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The version number of the meeting playbook stage text item.

