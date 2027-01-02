---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c8d64ab605f8545101e31f89913493b0f46e923a5dee9935f4d32b0f6c5c94
title: AcctMgrTargetDstr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/manufacturing-standard-object-account-manager-target-distribution.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-target-distribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86295290e5f98fd12360303584bbefb4bf13191781fa766efbcb8e8ea03b9b3b
products:
  - Manufacturing
---

# AcctMgrTargetDstr

Represents the account, product, and price book associated to an account manager target. It is a child object of the [AcctMgrTarget](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-target.md) object. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the account selected for an account manager target distribution.

### AcctMgrTargetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of an account manager target.

### AssignedTargetPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the parent account manager target value assigned to a team member.

### ListPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The list price of a product selected for an account manager target distribution.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The user-defined name of an account manager target.

### PricebookEntryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of a product in relation to the price book selected for an account manager target distribution.

### PricebookId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the price book selected for an account manager target distribution by product.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of a product selected for an account manager target distribution.

### TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The distribution value of an account manager target that has the measure type as `Currency`.

### TargetValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The distribution value of an account manager target that has the measure type as `Other`.

## Associated Objects

This object has the following associated objects. Unless noted, it is available in the same API version as this object.

**[AcctMgrTargetDstrChangeEvent](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[AcctMgrTargetDstrHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

