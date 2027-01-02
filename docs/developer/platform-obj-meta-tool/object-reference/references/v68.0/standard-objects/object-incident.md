---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 985816737458070a62668cd4e8e2bfd1632dbd39446ee5f112884a6b9a46f523
title: Incident
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-incident.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ba40fc7941c98a876c1711ca371cfaa92108fbf0f55e2a9c0c74a5c631deb2c
products:
  - Salesforce Platform
---
# Incident

An Incident is any unplanned business interruption that has wide-sweeping impacts and requires an urgent fix. This object contains the details of the incident, documenting the history of the incident from registration to closure.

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
- **Introduced:** API version 54.0
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of incident.

### CustomerFacingSummary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 68.0

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the incident. This field can store up to 32 KB of data, but only the first 255 characters appear in reports.

### DescriptionRichText

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 68.0

### DetectedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time (in UTC) when the incident was first detected.

### EndDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time (in UTC) when the incident ended.

### EntitlementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** Entitlement
- **Relationship type:** relationship
- **Refers to:** [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html)

### Impact

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The incident's impact.

The default value is 'High'.
- **Possible values:**
  - **High** — High
  - **Low** — Low
  - **Medium** — Medium

### ImpactedCustomerCount

- **Type:** int
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 68.0

### IncidentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique, system-generated number for the incident.

### IsAutomaticallyCreated

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 64.0
- **Default value:** false

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 54.0
- **Default value:** false

### IsMajorIncident

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the incident is business-critical. If set to `true`, the incident is widespread and business-critical. The default value is `false`.
- **Default value:** false

### IsStopped

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Default value:** false

### IsVipUserImpacted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Default value:** false

### LinkedCaseCount

- **Type:** int
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 68.0

### MajorIncidentStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0

### MajorIncidentStatusComments

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 64.0

### MilestoneStatus

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 54.0

### MilestoneTimer

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 66.0

### NextMilestoneId

- **Type:** reference
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** NextMilestone
- **Relationship type:** relationship
- **Refers to:** [EntityMilestone](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitymilestone.html)

### ParentIncidentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID of an incident above one or more related incidents in an incident hierarchy.

This is a relationship field.
- **Relationship name:** ParentIncident
- **Relationship type:** relationship
- **Refers to:** [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html)

### Priority

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The impact and urgency of the incident.

The default value is 'Critical'.
- **Possible values:**
  - **Critical** — Critical
  - **High** — High
  - **Low** — Low
  - **Moderate** — Moderate

### PriorityOverrideReason

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The reason why a priority should be changed or edited.

### ReportedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** ReportedBy
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ReportedMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates how the incident was reported to customer service.

### ReportedMethodIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### ResolutionDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time (in UTC) when the incident was resolved.

### ResolutionStatusCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### ResolutionSummary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of possible steps to resolve the incident.

### ResolvedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID of the user who resolved the incident.

This is a relationship field.
- **Relationship name:** ResolvedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SlaExitDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0

### SlaStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0

### StartDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time (in UTC) when the incident began.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Any custom or granular stages a customer may want to track.

The default value is 'New'.
- **Possible values:**
  - **Completed** — Completed
  - **In Progress** — In Progress
  - **New** — New
  - **Open** — Open
  - **Problem Created** — Problem Created
  - **Resolved** — Resolved

### StatusCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The incident's status.

The default value is 'New'.
- **Possible values:**
  - **Completed** — Completed
  - **InProgress** — InProgress
  - **New** — New
  - **Open** — Open
  - **ProblemCreated** — ProblemCreated
  - **Resolved** — Resolved

### StopStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0

### SubCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of incident. One level deeper than Category. Administrators set field values.

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A brief description of the incident.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of incident, for example, question or problem. Administrators set field values.

### Urgency

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A measure of how long the resolution can be delayed until an incident, problem, or change has a significant business impact.

The default value is 'High'.
- **Possible values:**
  - **High** — High
  - **Low** — Low
  - **Medium** — Medium

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [IncidentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [IncidentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [IncidentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [IncidentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [IncidentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

