---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c9cfda91e4c18383459d11f8fdbd4c3b4a90a84d38cf249155193ef58171b5b
title: FlowRecordVersionOccurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-flowrecordversionoccurrence.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordversionoccurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28c92d213fba7fc252bc85b363f613bb11f4757a33b9e51f9e5cd2920c21b986
products:
  - Salesforce Platform
---
# FlowRecordVersionOccurrence

Represents an instance of a recurring flow that runs on a schedule.

## Version

Introduced in API version 60.0.

## Supported Calls

`describe()`, `read()`

## Fields

### CompletedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The ID of the data space for this occurence.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Enqueued

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0

### Entries

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of entries for this occurrence.

### ErrorDetail

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** A description of the error.

### Errors

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of errors for this occurrence.

### Exits

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of exits for this occurrence.

### FlowRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the associated flow record.
- **Relationship name:** FlowRecord
- **Relationship type:** relationship
- **Refers to:** [FlowRecord](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecord.html)

### FlowRecordVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the associated version of the flow record.
- **Relationship name:** FlowRecordVersion
- **Relationship type:** masterdetail
- **Refers to:** [FlowRecordVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordversion.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Flow Version Occurrence.

### ProgressStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 63.0
- **Description:** The running status of the flow interview.
- **Possible values:**
  - **Canceled** — Canceled
  - **Completed** — Completed
  - **Error** — Error
  - **Finishing** — Finishing
  - **InProgress** — InProgress
  - **PreparingData** — PreparingData

### ScheduledDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The scheduled time and date of the occurrence.

### Stopped

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of flows that were stopped for this occurrence.

