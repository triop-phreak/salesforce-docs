---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c73cd6b90fb84e1d741c9456bcfe1276dbfbb0f2aa9297bf6c8fa76988b3c63
title: MemberPlanCarePlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-memberplancareplan.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-memberplancareplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e8d07181d4e382953eee773bbe890a6a1b51476efd5ff0c24f3c1b72768e559
products:
  - Health
---

# MemberPlanCarePlan

Represents a junction between member plans and care plans. It defines the problems, goals, and interventions in a care plan based on the patient's health plan coverage. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CarePlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care plan associated with the member plan.

    This field is a relationship field.

-   **Relationship Name**: CarePlan
-   **Refers To**: CarePlan

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### MemberPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent member plan associated with the care plan.

    This field is a relationship field.

-   **Relationship Name**: MemberPlan
-   **Relationship Type**: Master-detail
-   **Refers To**: MemberPlan (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MemberPlanCarePlanChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [MemberPlanCarePlanFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MemberPlanCarePlanHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

