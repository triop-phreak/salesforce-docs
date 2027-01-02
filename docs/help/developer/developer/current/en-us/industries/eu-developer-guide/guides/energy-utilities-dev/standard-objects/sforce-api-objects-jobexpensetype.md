---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 998185b1363f555c70f6bd244a8fc17814eb0eda8a359a71c8893d212dbd46b8
title: JobExpenseType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-jobexpensetype.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-jobexpensetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 063254285f392f506039dca58a104de1acff161f39c795e63195b2743601d4e0
products:
  - Energy and Utilities
---

# JobExpenseType

Represents a unique expense type associated with a standard job in an organization, which is used to measure the job costs and budget. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the job expense in the Enterprise Asset Management system.

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the job expense is no longer in effect.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the job expense takes effect.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier of the job expense.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the job expense type is active.
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the job expense in the Enterprise Asset Management system.
