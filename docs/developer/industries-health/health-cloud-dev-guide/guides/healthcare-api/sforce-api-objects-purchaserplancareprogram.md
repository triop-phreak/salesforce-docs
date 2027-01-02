---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eca129433e7f22fd68aa3e5dfc3ef18a1eeae414a8e57247125d9a5bfd859408
title: PurchaserPlanCareProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-purchaserplancareprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-purchaserplancareprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb49382b6f015fde98f7748b9ab62a6f4665fe90815c767976cf697228ce9908
products:
  - Health
---

# PurchaserPlanCareProgram

Represents a junction between puchaser plans and care programs. It defines the care programs that are available under a purchaser plan such as employer-sponsored programs for managing chronic conditions. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care program associated with the purchaser plan.

    This field is a relationship field.

-   **Relationship Name**: CareProgram
-   **Refers To**: CareProgram

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of this record.

### PurchaserPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent purchaser plan associated with the care program.

    This field is a relationship field.

-   **Relationship Name**: PurchaserPlan
-   **Relationship Type**: Master-detail
-   **Refers To**: PurchaserPlan (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PurchaserPlanCareProgramChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [PurchaserPlanCareProgramFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [PurchaserPlanCareProgramHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

