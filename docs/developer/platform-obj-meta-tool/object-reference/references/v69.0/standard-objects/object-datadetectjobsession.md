---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cf8213507460229251c3423d4dd265f66b42f7c1f224dc76e9a3feefbef2d1f
title: DataDetectJobSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetectjobsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectjobsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff0ac42fb91c65d7e350fb5e8d773a1bcd0138c343295937cfa831193dee10ad
products:
  - Salesforce Platform
---

# DataDetectJobSession

Represents a run of a DataDetect scan policy that's triggered manually.

## Version

Introduced in API version 62.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Fields

### CsvGenerationStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0

### DataDetectPolicyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the scan policy associated with this job session.

This field is a relationship field.
- **Relationship name:** DataDetectPolicy
- **Relationship type:** relationship
- **Refers to:** [DataDetectPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicy.html)

### DataDetectPolicyScheduleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Relationship name:** DataDetectPolicySchedule
- **Relationship type:** relationship
- **Refers to:** DataDetectPolicySchedule

### DataDetectPolicySnapshotId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the snapshot of the scan policy associated with this job session.

This field is a relationship field.
- **Relationship name:** DataDetectPolicySnapshot
- **Relationship type:** masterdetail
- **Refers to:** [DataDetectPolicySnapshot](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicysnapshot.html)

### EndTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Time and date when the data scan completes.

### HasClassicEncryptedField

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 67.0
- **Description:** Indicates that if the user is permitted to view classic encrypted fields, they can view these fields in the scan results.

The default value is false.
- **Default value:** false

### IsResumable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 67.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated name of the job session.

### PolicyJobStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the data scan.

The default value is `Scheduled`.
- **Possible values:**
  - **Stopped** — Stopped
  - **Completed** — Completed
  - **Failed** — Failed
  - **PartialSuccess** — PartialSuccess
  - **Running** — Running
  - **Scheduled** — Scheduled (default)
  - **TimedOut** — TimedOut
- **Default value:** Scheduled

### RunByUser

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** User who started the job session or data scan.

### SessionEndTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### SessionStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** Time and date when the data scan begins.

### StartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### StoppedByUser

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DataDetectJobSessionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

