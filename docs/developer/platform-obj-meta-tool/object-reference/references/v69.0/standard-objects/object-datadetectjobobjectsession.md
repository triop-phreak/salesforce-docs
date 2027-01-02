---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b0ba0eb455df15578b6bdf2fca18861e7e53ad44bb381dcbd991eea023baa24
title: DataDetectJobObjectSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetectjobobjectsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectjobobjectsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52b9500f2b0c2fc813ca6a483318ffe40a4b1a4706d733cda01b19ee606e2922
products:
  - Salesforce Platform
---

# DataDetectJobObjectSession

For internal use only.

## Version

Introduced in API version 63.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### CurrentObject

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### DataDetectJobSessionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** DataDetectJobSession
- **Relationship type:** masterdetail
- **Refers to:** [DataDetectJobSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectjobsession.html)

### EndTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### JobIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### JobStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### LastScannedRecord

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Data Detect Job Object Session.

### NumberOfAttempts

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Default value:** 0

### ScannedRecordsCount

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### SessionEndTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### SessionStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### StartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

