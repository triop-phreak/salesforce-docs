---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36a89c0548afcf94e14b40396071a962363906758b918af76b8196b783034b6b
title: ResourceCallOutAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-resourcecalloutassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-resourcecalloutassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d266ea73fed6fde2eaec9657fc073184419d3e3cb1a672321eb3170c018fea2b
products:
  - Energy and Utilities
---

# ResourceCallOutAssignment

Each row represents the association between a resource call out and the service resources eligible to respond. The object captures the contact priority (rank), the last contact attempt details, and the final response. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrentRankNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The current priority order in which the resource should be contacted.
-

### ExceptionDetails

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The additional information that a dispatcher enters to explain exceptions for the resource call out assignment.

### FinalResponseDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the final response was received.

### FitmentScore

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The fitment score calculated for the service resource on this resource call out assignment.

### IsManuallyCreated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the service resource was added to the call out manually by a dispatcher (true) or not (false).
- **Default value**: `false`

### LastCallOutDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the last call-out assignment was made.

### LastCallOutMethod

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the last call out method used to notify the service resource for the resource call out assignment.
- **Possible values**:

  - `Push Notification`

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the resource call out assignment.

### OriginalRankNumber

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The original priority order in which the resource should be contacted.

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the reference record associated with the resource call out assignment. This field is a relationship field.
- **Relationship Name**: ReferenceRecord
- **Refers To**: ServiceResource

### ResourceCallOutId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent object associated with the record. This field is a relationship field.
- **Relationship Name**: ResourceCallOut
- **Relationship Type**: Master-detail
- **Refers To**: ResourceCallOut (the master object)

### ResourceCallOutRequirementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the resource call out requirement associated with the resource call out assignment. This field is a relationship field.
- **Relationship Name**: ResourceCallOutRequirement
- **Refers To**: ResourceCallOutRequirement
-

### ResourceCallOutRqmtRunId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the resource call out requirement run associated with the resource call out assignment.

This field is a relationship field.

- **Relationship Name**: ResourceCallOutRqmtRun
- **Refers To**: ResourceCallOutRqmtRun

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the resource call out assignment.

Possible values are:

- `Accepted`
- `Declined`
- `Expired`
- `Failed`
- `ManuallyAccepted`—Manually Accepted
- `ManuallyDeclined`—Manually Declined
- `Notified`
- `Queued`
- `Skipped`

The default value is `Queued`.

### TotalCallOutAttemptCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The total number of notification attempts made to this service resource for the call out. This field is a calculated field.

### UnavailabilityReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the reason the service resource is unavailable for the resource call out assignment.

Possible values are:

- `Off Sick`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ResourceCallOutAssignmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html):** Change events are available for the object.
