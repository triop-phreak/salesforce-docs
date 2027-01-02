---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebeed41a1c0572d35355a308f8eabb40ad37d85593844d12110426fa3641f70a
title: BenefitProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-benefitproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-benefitproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d51becf84f3cb317e20844910aac5172c65a9cdea551649fbab48f77aa4ae01e
products:
  - Public Sector
---

# BenefitProduct

Represents a product or benefit authorized for delivery under a public sector program benefit.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the benefit.

    This field is a relationship field.

-   **Relationship Name**: Benefit
-   **Relationship Type**: Master-detail
-   **Refers To**: Benefit (the master object)

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the benefit is active.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferencedDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the public program benefit.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the product or benefit authorized for delivery.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2
