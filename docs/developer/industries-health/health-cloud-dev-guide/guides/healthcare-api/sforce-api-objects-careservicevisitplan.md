---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53b530c3f3ada21779aeacd4cb4bd3dda183ec898af3d0abe8ae2a7b177ad720
title: CareServiceVisitPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careservicevisitplan.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careservicevisitplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 512a31095eff167377709fb85938dfc708cc127071d888b844e8056420b2702b
products:
  - Health
---

# CareServiceVisitPlan

Associates a service request with the series of visits that are planned as part of that visit. The series of visits is represented using MaintenancePlan. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovedVisitCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of approved visits in the planned care service.

    This field is available in API version 59.0 and later.


### AssignedVisitCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of visits assigned with resources in a planned service.

### AuthorizationReferenceId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care request item that’s the record of authorization for the visit.
-   **Relationship Name**: AuthorizationReference
-   **Refers To**: CareRequestItem

### CanAutoscheduleVisits

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the next series of recurring home visits is automatically scheduled when the current set ends.
-   **Default value**: `false`

### CarePlanContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the care plan, care plan detail, goal assignment, or action plan associated with the care service visit.

    This field is a polymorphic relationship field.

-   **Relationship Name**: CarePlanContext
-   **Relationship Type**: Lookup
-   **Refers To**: ActionPlan, CarePlan, CarePlanDetail, GoalAssignment, GoalAssignmentDetail

    This field is available in API version 59.0 and later.


### ClinicalServiceRequestId

-   **Type**: Lookup
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The request for the service.
-   **Relationship Name**: ClinicalServiceRequest
-   **Refers To**: ClinicalServiceRequest

### CompletedVisitCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of visits that have been completed as part of the service.

### CreatedVisitCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of created visits in the planned care service.

    This field is available in API version 59.0 and later.


### FirstVisitStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date and time of the first visit in the set of recurring home visits.

### IsServiceAuthorizationRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the service has to be authorized before it’s provided.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### LastVisitStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date and time of the last visit in the set of recurring home visits.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: Polymorphic lookup
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the record.
-   **Relationship Name**: Owner
-   **Refers To**:

    -   Group
    -   User

### SchedulingInputs

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The inputs specified by the scheduler to schedule the home visits such as clinical service request, work type, and more.

### ServiceRequestId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service request for the service.
-   **Relationship Name**: ServiceRequest
-   **Refers To**: ClinicalServiceRequest

### UnassignedVisitCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of unassigned visits in a planned service.

### VisitPlanId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The series of visits planned for a service.
-   **Relationship Name**: VisitPlan
-   **Refers To**: MaintenancePlan

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareServiceVisitPlanChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [CareServiceVisitPlanFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareServiceVisitPlanHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareServiceVisitPlanShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

