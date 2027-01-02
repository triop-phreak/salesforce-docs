---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efa0889eeb22400032fa7f716712d124a5ff7edb07e2fb0598c5f4149a716943
title: PayPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-payperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-payperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 188287314f710cc46a446a65f88c9f238f38425df6b5cd8f29e60ba0e91d5657
products:
  - Energy and Utilities
---

# PayPeriod

Indicates the fixed time span of employee's work hours and earnings that are recorded and calculated for payroll. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the pay period.

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The external ID of the pay period.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The start date of the pay period.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The end date of the pay period.

### PayDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The payment date for the employees.

### PayGroup

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The group of employees that get paid during the same pay periods. This field is a relationship field.
-   **Relationship Name**: PayGroup
-   **Refers To**: PayGroup

