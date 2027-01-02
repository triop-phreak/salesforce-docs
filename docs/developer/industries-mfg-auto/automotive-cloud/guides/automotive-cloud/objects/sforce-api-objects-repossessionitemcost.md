---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bf6d0e0a7be6590513dd5c3ebab16d32140e2e74874806f9e8050d356983b8b
title: RepossessionItemCost
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionitemcost.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemcost.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5d157e0a4012cc02c62c81df57a16846674368c8e62cb06f5537fe117908ab7
products:
  - Automotive
---

# RepossessionItemCost

Represents a cost incurred for a repossession item, such as transportation, legal, storage, or repair charges. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CostbookId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The costbook record associated with the repossession item cost record to define the standard price list or a vendor rate card, ensuring that the costs being applied align with pre-negotiated contracts. This field is a relationship field.
-   **Relationship Name**: Costbook
-   **Relationship Type**: Lookup
-   **Refers To**: Costbook

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The identifier for the repossession item cost record.

### `RepossessionItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The repossession item record associated with the repossession item cost record. This field is a relationship field.
-   **Relationship Name**: RepossessionItem
-   **Relationship Type**: Lookup
-   **Refers To**: RepossessionItem

### `TotalCost`

-   **Type**: currency
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: A derived currency amount that represents the final expense value collected from the associated repossession item cost detail records.

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The categorized picklist defining the nature of the expense, crucial for financial reporting and tax categorization. Possible values are: `Transportation`, `Legal`, `Storage`, or `Repair`.

