---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19a0c0f1f369c50dab822e2b02f59eb9717f644d90be7642c647e9349331761e
title: TimeSheetEntrySpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_timesheetentryspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheetentryspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc75545fd0823c11047aeb3a7006bdbc9de1923ed75359413f9a40bb867f0c62
products:
  - Consumer Goods
---
# TimeSheetEntrySpec

Each row defines a timesheet activity, including its maximum allowed duration to enforce corporate time limits and prevent over-reporting for tasks such as sales or training.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityDurationUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Defines the unit of time (such as hours or minutes) for the maximum duration.

Possible values are:

-   `Hours`
-   `Minutes`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MaxActivityDuration

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the maximum allowable time for a single entry.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### RelatedRecordId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The template that defines the core activity or visit specification (such as sales, merchandising, or training) for the task being logged in the time sheet entry.

This is a polymorphic relationship field.

**Relationship Name:** RelatedRecord

**Relationship Type:** Lookup

**Refers To:** VisitSpec

### TimeSheetSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The parent time sheet specification to which this entry specification belongs.

This is a relationship field.

**Relationship Name:** TimeSheetSpec

**Relationship Type:** Master-Detail

**Refers To:** TimeSheetSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TimeSheetEntrySpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
