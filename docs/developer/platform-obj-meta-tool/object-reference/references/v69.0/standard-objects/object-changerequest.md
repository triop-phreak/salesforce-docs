---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a71751a626a3586cfb9ed157b95410580ae4e89ec729a97721f05e286d535a5
title: ChangeRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-changerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ed66839b03713c83280ad23f1e62e8c130294821c982693c2a8961712fe7727
products:
  - Salesforce Platform
---

# ChangeRequest

Represents a decision to implement a formal request for a change (RFC).

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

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

### BusinessJustification

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the business reason to implement the change. This field can store up to 32 KB of data, but only the first 255 characters display in reports.

### BusinessReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The core reason for creating the change request.
- **Possible values:**
  - **t2** — t2

### CalculatedRiskScore

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of change request. Administrators set field values.

### ChangeRequestNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique, system-generated change request number.

### ChangeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of change request. Administrators set field values.
- **Possible values:**
  - **Emergency** — Emergency
  - **Major** — Major
  - **Normal** — Normal
  - **Standard** — Standard

### ClosedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ClosedStatusCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 63.0

### ClosedStatusComments

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0

### CompletionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the change request. This field can store up to 32 KB of data, but only the first 255 characters display in reports.

### EntitlementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** Entitlement
- **Relationship type:** relationship
- **Refers to:** [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html)

### EstimatedEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time (in UTC) when the change request is estimated to be implemented.

### EstimatedStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The estimated date and time (in UTC) when the change request is implemented.

### FinalReviewDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time (in UTC) when the change request was reviewed.

### FinalReviewNotes

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Notes left by the change request reviewer. This field can store up to 32 KB of data, but only the first 255 characters display in reports.

### Impact

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Shows the impact of a requested change.

The default value is 'High'.
- **Possible values:**
  - **High** — High
  - **Low** — Low
  - **Medium** — Medium

### ImpactedCustomerCount

- **Type:** int
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 68.0

### ImplementationPlan

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0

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

### Priority

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The impact and urgency of a requested change.

The default value is 'Critical'.
- **Possible values:**
  - **Critical** — Critical
  - **High** — High
  - **Low** — Low
  - **Moderate** — Moderate

### RemediationPlan

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the steps required to resolve the incident. This field can store up to 32 KB of data, but only the first 255 characters display in reports.

### RequestedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** RequestedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ReviewerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who reviewed the change request.

This is a relationship field.
- **Relationship name:** Reviewer
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RiskImpactAnalysis

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** An assessment of the risk involved with the implementation of the change request. Administrators set field values, and each value can have up to 20 characters.

### RiskLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The risk level associated with adopting the requested change.

The default value is 'High'.
- **Possible values:**
  - **High** — High
  - **Low** — Low
  - **Medium** — Medium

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
- **Description:** Represents any custom or granular stages a customer may want to track. This will be a dependent picklist.

The default value is 'New'.
- **Possible values:**
  - **Approved** — Approved
  - **Canceled** — Canceled
  - **Closed** — Closed
  - **Implementing** — Implementing
  - **New** — New
  - **Open** — Open
  - **Planning** — Planning
  - **Rejected** — Rejected
  - **Reviewed** — Reviewed
  - **Scheduled** — Scheduled

### StatusCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the change.

The default value is 'New'.
- **Possible values:**
  - **Approved** — Approved
  - **Canceled** — Canceled
  - **Closed** — Closed
  - **Implementing** — Implementing
  - **New** — New
  - **Open** — Open
  - **Planning** — Planning
  - **Rejected** — Rejected
  - **Reviewed** — Reviewed
  - **Scheduled** — Scheduled

### StopStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 64.0

### SubCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A brief description of the requested change.

### TestPlan

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Urgency

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ChangeRequestChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 59.0.

- [ChangeRequestFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ChangeRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ChangeRequestOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ChangeRequestShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

