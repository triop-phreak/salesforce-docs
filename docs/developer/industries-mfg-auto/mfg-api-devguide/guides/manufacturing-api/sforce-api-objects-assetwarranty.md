---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2c29fbe7f340cbc931384e4375141b3dc4308d40ed2253f679ff90151facd2e
title: AssetWarranty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-assetwarranty.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-assetwarranty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ffcb6cf5b058601ac51a2f6d37ebc90fe702f113e16dec9afc2637782174277
products:
  - Manufacturing
---

# AssetWarranty

Defines the warranty terms applicable to an asset along with any exclusions and extensions. This object is available in Manufacturing Cloud in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the asset this asset warranty applies to.

    This field is a relationship field.

-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### AssetWarrantyNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The identifier of the asset warranty record.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this asset warranty expires.

### ExchangeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of exchange offered by this asset warranty.
-   **Possible values**:

    -   `Advance Exchange`
    -   `Loaner`
    -   `Return Exchange`

### Exclusions

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description of any exclusions.

### ExpensesCovered

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of expenses covered.

### ExpensesCoveredEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which cover for expenses ends.

### IsTransferable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the asset warranty can be transferred to a new owner (`true`) or not (`false`).
-   **Default value**: `false`

### LaborCovered

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of labor covered.

### LaborCoveredEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which cover for labor ends.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the asset warranty was last modified.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the asset warranty was last viewed.

### PartsCovered

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of parts covered.

### PartsCoveredEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which cover for parts ends.

### Pricebook2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The price book item associated with this asset warranty term.

    This field is a relationship field.

-   **Relationship Name**: Pricebook2
-   **Relationship Type**: Lookup
-   **Refers To**: Pricebook2

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date on which cover under this asset warranty starts.

### WarrantyTermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the warranty term this asset warranty term extends.

    This field is a relationship field.

-   **Relationship Name**: WarrantyTerm
-   **Relationship Type**: Lookup
-   **Refers To**: WarrantyTerm

### WarrantyType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of the asset warranty.
-   **Possible values**:

    -   `Repair`
    -   `Standard`
    -   `Supplier`

