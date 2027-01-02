---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35fd9bd8a98ff11bb591a6abfdec95b7b8d9884db1fa1c756153d89e0ab47ab6
title: ActionPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-actionplan.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28c43a356baef3f0a0bfc5c173d26bbbb8e235ea50501b58aab53a4e449b55ac
products:
  - Consumer Goods
---

# ActionPlan

Represents the instance of an action plan, a set of tasks created from an action plan template. This object is available in API version 44.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActionPlanState

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The action plan's state. Default values are Not Started, In Progress, Canceled, and Completed.

Possible values are:

-   `Not Started`
-   `In Progress`
-   `Canceled`
-   `Completed`

### ActionPlanTemplateVersionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the version of the action plan template used to create this action plan. At creation, the referenced action plan template must be in the published state.

This is a relationship field.

**Relationship Name:** ActionPlanTemplateVersion

**Relationship Type:** Lookup

**Refers To:** ActionPlanTemplateVersion

### ActionPlanType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** The action plan's type. Always set to Industries.

Possible values are:

-   `Industries`
-   `Retail`

### ActualEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update



### ActualStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update



### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update



### IsUsingHolidayHours

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Indicates that task completion dates have been calculated by incrementing the task offset for each non-work day, excluding recurring holidays.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of the action plan.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who owns this record.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### RecordCreationType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of record creation.

Possible values are:

-   `Master`
-   `Autocreated`

### RecurringScheduleId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the recurring schedule.

This is a relationship field.

**Relationship Name:** RecurringSchedule

**Relationship Type:** Lookup

**Refers To:** RecurrenceSchedule

### ScheduleFrequency

**Type:** string

**Properties:** Filter, Group, Nillable, Sort



### ShouldAllowOverride

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** The default value is false .

### StartDate

**Type:** date

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** The start date of this action plan.

### StatusCode

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update



Possible values are:

-   `NotStarted`
-   `InProgress`
-   `Completed`
-   `Canceled`

### TargetId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The ID of the parent Account record that relates to this action plan.

This is a polymorphic relationship field.

**Relationship Name:** Target

**Relationship Type:** Lookup

**Refers To:** Account, Asset, Case, Contact, Contract, Lead, Opportunity, Visit, WorkOrder, WorkOrderLineItem
