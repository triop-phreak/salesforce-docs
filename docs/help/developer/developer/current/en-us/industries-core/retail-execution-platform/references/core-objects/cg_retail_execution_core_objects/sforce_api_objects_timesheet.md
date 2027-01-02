---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c16963d5e001d19609b0a20ff6b8dc9b8eecca0004240fe8bb0752fc12fca3f0
title: TimeSheet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_timesheet.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timesheet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ff215b97aee1fbfe9e30bb0af337259e74d6bff2a447ae50f9e0ac4011e228f
products:
  - Consumer Goods
---
# TimeSheet

Represents a schedule of a service resource’s time in Field Service or Workforce Engagement.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssigneeId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related record to which this time sheet is assigned.

This is a relationship field.

**Relationship Name:** Assignee

**Relationship Type:** Lookup

**Refers To:** User

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The last day the time sheet covers.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner of the time sheet.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### Remarks

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Remarks for the time sheet.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The first day the time sheet covers.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The status of the time sheet. The picklist includes the following values, which can be customized: New Submitted Approved

### TimeSheetNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** An auto-generated number identifying the time sheet.

### TimeSheetRecordedDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the time sheet was recorded.

### TimeSheetSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related time sheet specification.

This is a relationship field.

**Relationship Name:** TimeSheetSpec

**Relationship Type:** Lookup

**Refers To:** TimeSheetSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TimeSheetHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[TimeSheetOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[TimeSheetShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
