---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e1acf7525d911463efd034cd69ac1c7759bfefdb2a86ef401a72bbf0ea8cddf
title: PayType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-paytype.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-paytype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f29dd92b54869014d56470de7aa9b0f1f302ac9b06b0d023b8776725f291d14
products:
  - Energy and Utilities
---

# PayType

Represents the type of pay provided to the field service worker that determines the hourly rate based on a labor agreement.  This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the pay type.

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the pay type is no longer in effect.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the pay type takes effect.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier of the pay type.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the pay type is active.
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the pay type.

### WageType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of pay provided to the field service worker.
-   **Default value**: `RegularTime`
-   **Possible values**:

    -   `DoubleTime`—Double Time
    -   `RegularTime`—Regular Time
    -   `TimeAndAHalf`—Time and a Half
    -   `UnpaidTime`—Unpaid Time
