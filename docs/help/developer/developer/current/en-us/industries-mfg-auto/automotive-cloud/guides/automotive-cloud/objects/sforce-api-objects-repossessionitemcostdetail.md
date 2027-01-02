---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19faa1f01021c67b2c2c50cf547a84c49ecadc0e7e768d470c58bd589f3ddf47
title: RepossessionItemCostDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionitemcostdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemcostdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2bb72f5cc696e4b1a5eb6034115ef38b4f49fa6c5699d5305ec3ad84b5f4376
products:
  - Automotive
---

# RepossessionItemCostDetail

Represents an individual line-item charge that makes up the total cost of a repossession item. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Cost`

-   **Type**: currency
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The currency for the repossession item cost detail.

### `CostbookEntryId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The costbook entry record associated with the repossession item cost detail record, linking the item to a pre-defined standard rate or unit price for the service. This field is a relationship field.
-   **Relationship Name**: CostbookEntry
-   **Relationship Type**: Lookup
-   **Refers To**: CostbookEntry

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The identifier for the repossession item cost detail record.

### `ProductId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product2 entry associated with the repossesion item cost detail. This field is a relationship field.
-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### `RepossessionItemCostId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The repossession item cost record associated with the repossession item cost detail record. This field is a relationship field.
-   **Relationship Name**: RepossessionItemCost
-   **Relationship Type**: Master-Detail
-   **Refers To**: RepossessionItemCost

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The nature of the repossession cost item, such as labor, administrative, or surcharge. Possible values are: `Surcharge`, `Service Tax`, or `Documentation`.

