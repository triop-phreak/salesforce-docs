---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ee16346da719a569469669205f90869eeaef2d724f376f197c906e13bca243d
title: RepossessionItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionitem.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6a4b0411c6c356426d298d4258176758dfa1abba837f631f33ad6f974bc317d
products:
  - Automotive
---

# RepossessionItem

Represents an individual asset targeted for recovery within a repossession case. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AssetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The physical property, such as a vehicle or equipment, being targeted for recovery as the repossession item. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### `CompletionDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the repossession for the item was finalized or the asset was successfully secured.

### `InitiationDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the recovery activity for the repossession item was initiated.

### `IsOnHold`

-   **Type**: boolean
-   **Properties**: Filter, Group, Sort
-   **Description**: Indicates whether the repossession activity for the item is paused (true) or not (false), due to legal or operational constraints.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated unique identifier for a repossession item record.

### `PartyFinancialAssetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The party financial asset record associated with the repossession item. This field is a relationship field.
-   **Relationship Name**: PartyFinancialAsset
-   **Relationship Type**: Lookup
-   **Refers To**: PartyFinancialAsset

### `RelatedItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The related item associated with the repossession item which can be either a party financial asset or an asset record, establishing a relationship with the repossession record. This field is a relationship field.
-   **Relationship Name**: RelatedItem
-   **Relationship Type**: Lookup
-   **Refers To**: PartyFinancialAsset Asset

### `RepossessionId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The repossession record associated with the repossession item. This field is a relationship field.
-   **Relationship Name**: Repossession
-   **Relationship Type**: Lookup
-   **Refers To**: Repossession

### `Stage`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The current stage of the repossession item. Possible values are: `Pending`, `In Progress`, or `Completed`.

