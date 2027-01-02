---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fbf6fb0b3426d6c823beeb17857d040752b2fae3a53256ff4c93c9f835bfef5
title: CarePlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-careplan.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-careplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6feb015ce0263c36880e11bb2780f0df2b2dfcb8de7c8cb8d94a3c5758535032
products:
  - Public Sector
---



# CarePlan

Represents an instantiation of a care plan template for a particular individual in order to reach specific goals. This object is available in API version 55.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CarePlanTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care plan template associated with the care plan.

  This is a relationship field.

- **Relationship Name**: CarePlanTemplate
- **Relationship Type**: Lookup
- **Refers To**: CarePlanTemplate

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The case associated with the care plan.

  This is a relationship field.

- **Relationship Name**: Case
- **Relationship Type**: Master-Detail
- **Refers To**: Case

### CaseProceedingResultId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The outcome of a legal case for a participant.

  This field is a relationship field.

  Available with a Public Sector license and in API version 58.0 and later.

- **Relationship Name**: CaseProceedingResult
- **Relationship Type**: Lookup
- **Refers To**: CaseProceedingResult

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The claim with which the care plan is associated.

  Available with a Public Sector license and in API version 59.0 and later.

  This field is a relationship field.

- **Relationship Name**: Claim
- **Relationship Type**: Lookup
- **Refers To**: Claim

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description for the care plan record.

### EndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date until when the care plan is effective.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the care plan record.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The account associated with the care plan.

  This is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact

### StartDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date from when the care plan is effective.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the care plan.
- **Possible values**:

  - `Active`
  - `Cancelled`
  - `Completed`
  - `Draft`
  - `Proposed`

### TaskJobStatus

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the status of the task in the task queue.
- **Possible values**:

  - `Completed`
  - `Failed`
  - `InProgress`
  - `Submitted`

### TaskJobStatusMessage

- **Type**: textarea
- **Properties**: Nillable
- **Description**: The message that describes the status of the task in the queue.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [CarePlanFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CarePlanHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.


