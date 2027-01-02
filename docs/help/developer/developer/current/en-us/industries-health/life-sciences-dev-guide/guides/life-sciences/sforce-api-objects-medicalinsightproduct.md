---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12f1a30046a22bbc7441ca4a25eca5429a2cd6164c2fb49ef36b6d912b544796
title: MedicalInsightProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-medicalinsightproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-medicalinsightproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fc15aa3cf10c31e981a62e0d51bd9520fb1f8281f1a1a4ba01c126f738b7a95
products:
  - Life Sciences
---

# MedicalInsightProduct

Represents the product related to the medical insight.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### DisplayName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The brand name of the product.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MedicalInsightId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The medical insight associated with the product. This field is a relationship field.
-   **Relationship Name**: MedicalInsight
-   **Relationship Type**: Master-detail
-   **Refers To**: MedicalInsight (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the medical insight product record.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product or life sciences marketable product associated with the medical insight. This field is a polymorphic relationship field.
-   **Relationship Name**: Product
-   **Refers To**: LifeSciMarketableProduct, Product2

