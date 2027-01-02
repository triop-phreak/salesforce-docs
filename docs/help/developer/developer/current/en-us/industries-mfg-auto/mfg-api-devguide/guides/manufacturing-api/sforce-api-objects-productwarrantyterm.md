---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05222839aaa6321b2ebcf9353264d1303b593a320309fd38c8f5cb9a467cdba1
title: ProductWarrantyTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productwarrantyterm.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productwarrantyterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baf3ca62a40a4d568b087a98d74151167aa09366290d9ef72de297b201389999
products:
  - Manufacturing
---

# ProductWarrantyTerm

Defines the relationship between a product or product family and a warranty term. This object is available in Manufacturing Cloud in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CoveredProductFamily

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product family that the warranty term applies to.
-   **Possible values**:

    -   `None`

### CoveredProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product that the warranty term applies to.

    This field is a relationship field.

-   **Relationship Name**: CoveredProduct
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product warranty term was last modified.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product warranty term was last viewed.

### ProductWarrantyTermNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The identifier for this product warranty term.

### WarrantyTermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the associated warranty term.

    This field is a relationship field.

-   **Relationship Name**: WarrantyTerm
-   **Relationship Type**: Lookup
-   **Refers To**: WarrantyTerm

