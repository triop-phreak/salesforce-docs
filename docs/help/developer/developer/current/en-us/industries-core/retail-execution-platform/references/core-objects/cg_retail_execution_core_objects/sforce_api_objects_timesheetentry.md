---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7a05ffe30e945762cf3be991ca49a6950a3957a6b8ec65df40cc4cfdddb548a
title: TimeSheetEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_timesheetentry.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheetentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b943d0e58ceaaab06bd8c9690af9085acc68eb094ab0cda23710a7e9da8abd6
products:
  - Consumer Goods
---
# TimeSheetEntry

Represents a span of time that a service resource spends on a field service task.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Notes on how the time was spent. For example, “This service took longer than normal because the machine was jammed.”

### EndTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time the activity finished.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### StartTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time the activity began.

### Subject

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Activity performed; for example, repair, lunch, or travel.

### TimeSheetEntryNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** An auto-generated number identifying the time sheet entry.

### TimeSheetEntrySpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The specification associated with the parent time sheet for this entry.

This is a relationship field.

**Relationship Name:** TimeSheetEntrySpec

**Relationship Type:** Lookup

**Refers To:** TimeSheetEntrySpec

### TimeSheetId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The time sheet associated with the time sheet entry.

This is a relationship field.

**Relationship Name:** TimeSheet

**Relationship Type:** Master-Detail

**Refers To:** TimeSheet

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TimeSheetEntryHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
