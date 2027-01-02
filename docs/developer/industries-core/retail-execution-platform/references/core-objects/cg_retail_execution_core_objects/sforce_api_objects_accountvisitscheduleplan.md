---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3c626214baeb5aee49c6c4994eba8c6c3743a38a4b46a45cfae0281b881c7ff
title: AccountVisitSchedulePlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_accountvisitscheduleplan.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountvisitscheduleplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 231fe1351e4a09bd617e2d4811b1f77c5705eed163145d1952fa38485a7a32bc
products:
  - Consumer Goods
---
# AccountVisitSchedulePlan

Each row represents the scheduling configuration for an account and visit type, including frequency, cadence, and preferred days.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The account that needs visit scheduling.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### BusinessFunction

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Acts as a functional filter to align automatic visit generation with specific business objectives.

### ExecutionOverdueDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date by which the scheduled visit must be completed before it is classified as overdue.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related internal organization unit.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the visit schedule record is active.

### IsOverdueCheck

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Specifies if an account is relevant for visit overdue check.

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

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PlannedVisitDay

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the specific day of the week (e.g., Monday, Tuesday) on which the visit is scheduled for the account.

Possible values are:

-   `Friday`
-   `Monday`
-   `Saturday`
-   `Sunday`
-   `Thursday`
-   `Tuesday`
-   `Wednesday`

### PlannedVisitStartTime

**Type:** time

**Properties:** Create, Filter, Sort, Update

**Description:** The preferred visit time.

### ScheduleEndDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The end date by which the visit schedule plan is active.

### ScheduleStartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The start date from which the visit schedule plan is active.

### ScheduleStartWeek

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The starting week index within a calendar year for a specific account visit plan.

### SchedulingMode

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the algorithmic approach for the automatic visit generation.

Possible values are:

-   `LastVisitAndFrequency`
-   `StartWeek`
-   `StartWeekYear`

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

### VisitDuration

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The numerical duration to complete all tasks and assessments during the scheduled visit.

### VisitDurationUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The unit of time that measures how long a visit lasts.

Possible values are:

-   `Hour`
-   `Minute`

### VisitInterval

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The interval between two automatically planned visits.

### VisitIntervalUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The time unit that defines the visit frequency.

Possible values are:

-   `Weeks`

### VisitSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The visit specification related to the visit schedule.

This is a relationship field.

**Relationship Name:** VisitSpec

**Relationship Type:** Lookup

**Refers To:** VisitSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountVisitSchedulePlanHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountVisitSchedulePlanOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountVisitSchedulePlanShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
