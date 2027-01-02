---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf016a05276177c239773d5b6f1846f6a4273c9bf8e1c761583e3a8acc74ad72
title: Problem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-problem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08ba461ae0326146b89f2e5024586ebaf3f50a3343f0137c56bcbca9ec64b337
products:
  - Salesforce Platform
---
# Problem

Problems represent the root cause data of one or more incidents. This object contains all the details of a problem, documenting the history of the problem from detection to closure.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignedGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** AssignedGroup
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### AssignedUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** AssignedUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### BusinessHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of problem. Administrators set field values.

### Comments

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 64.0

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the problem. This field can store up to 32 KB of data, but only the first 255 characters appear in reports.

### EntitlementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** Entitlement
- **Relationship type:** relationship
- **Refers to:** [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html)

### Impact

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The problem's impact.

The default value is 'High'.
- **Possible values:**
  - **High** — High
  - **Low** — Low
  - **Medium** — Medium

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 64.0
- **Default value:** false

### IsStopped

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 64.0
- **Default value:** false

### MilestoneStatus

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 64.0

### ParentProblemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of a problem above one or more related problems in a problem hierarchy.

This is a relationship field.
- **Relationship name:** ParentProblem
- **Relationship type:** relationship
- **Refers to:** [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html)

### PermanentSolution

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0

### Priority

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The impact and urgency of the problem.

The default value is 'Critical'.
- **Possible values:**
  - **Critical** — Critical
  - **High** — High
  - **Low** — Low
  - **Moderate** — Moderate

### PriorityOverrideReason

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The reason why the priority should be changed or edited.

### ProblemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique, system-generated problem number.

### ReportedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** ReportedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ResolutionDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time (in UTC) when the problem was resolved.

### ResolutionStatusCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0

### ResolutionSummary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the steps needed to resolve the incident.

### ResolvedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who resolved the problem.

This is a relationship field.
- **Relationship name:** ResolvedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RootCauseSummary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the problem resolution or root cause. This field can store up to 32 KB of data, but only the first 255 characters display in reports.

### SlaExitDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 64.0

### SlaStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 64.0

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Any custom or granular stages customers wants to track. This will be a dependent picklist.

The default value is 'New'.
- **Possible values:**
  - **Closed** — Closed
  - **Fix in Progress** — Fix in Progress
  - **Known Error** — Known Error
  - **New** — New
  - **Open** — Open
  - **Pending Change** — Pending Change
  - **Resolved** — Resolved
  - **Root Cause Analysis** — Root Cause Analysis
  - **Work In Progress** — Work In Progress

### StatusCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the problem.

The default value is 'New'.
- **Possible values:**
  - **Closed** — Closed
  - **FixInProgress** — FixInProgress
  - **KnownError** — KnownError
  - **New** — New
  - **Open** — Open
  - **PendingChange** — PendingChange
  - **Resolved** — Resolved
  - **RootCauseAnalysis** — RootCauseAnalysis
  - **WorkInProgress** — WorkInProgress

### StopStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 64.0

### SubCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of problem. One level deeper than Category. Administrators set field values.

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A brief description of the problem.

### Urgency

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A measure of how long a resolution can be delayed until an incident, problem, or change has a significant business impact.

The default value is 'High'.
- **Possible values:**
  - **High** — High
  - **Low** — Low
  - **Medium** — Medium

### Workaround

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProblemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProblemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProblemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 53.0.

