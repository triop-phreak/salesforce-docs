---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdc23615be02a1c9805eef95cc5ee3e834700a73a67097fda8b3fc31187846a1
title: IndividualApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-individualapplication.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-individualapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df9376b5f1f95cf59c5383673b8ccc598cfae0bad2cd9fa6bc9a387b8e2206c0
products:
  - Energy and Utilities
---

# IndividualApplication

Each row represents an application form submitted by an individual. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available with EAndU Cloud Program Access permission set.

**See Also**  


-   [IndividualApplication](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_individualapplication.htm)

## Fields

### EntitlementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the entitlement associated with the individual application. This field is a relationship field.
-   **Relationship Name**: Entitlement
-   **Relationship Type**: Lookup
-   **Refers To**: Entitlement

### BusinessHoursId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID for the business hours used to determine the SLA calculation. This field is a relationship field.
-   **Relationship Name**: BusinessHours
-   **Relationship Type**: Lookup
-   **Refers To**: Business HoursId

### IsSlaPaused

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if the SLA timer is paused (`true`) or not (`false`).
-   **Default value**: `false`

### MilestoneStatus

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The milestone status of an individual application.

### SlaExitDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the SLA timer exits.

### SlaPauseDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the SLA timer was paused.

### SlaStartDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the SLA timer started.

