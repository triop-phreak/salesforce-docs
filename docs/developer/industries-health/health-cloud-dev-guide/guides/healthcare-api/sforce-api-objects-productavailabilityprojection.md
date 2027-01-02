---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 816ff0533395de38ac3a7f0c4615c8f3881db6924e968567ff928b8d61b6d31c
title: ProductAvailabilityProjection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-productavailabilityprojection.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-productavailabilityprojection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca12fbd430cd2558e2fb6f368bf3cd173c7a0c25d768cad7a3e4c06db3b5f4a4
products:
  - Life Sciences
---

# ProductAvailabilityProjection

Represents the projected product quantity available at an inventory location at various points in time. Records for this object are automatically created by Intelligent Sales. This object is available in API version 55.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: Lookup
-   **Properties**: Filter, Group, Sort
-   **Description**: The owner of the record.
-   **Refers To**: Group, User

### Product2Id

-   **Type**: Lookup
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The product whose quantity is available quantity is projected.
-   **Refers To**: Product2

### ProductLocationId

-   **Type**: Lookup
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The inventory location of the product with that quantity.
-   **Refers To**: Location

### ProjectedQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The quantity projected at the inventory for the specified date.

### ProjectionDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date for when the quantity projection is applicable.

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The status of the inventory based on the projected quantity and the required quantity for that day.
-   **Possible values**:

    -   `Available`
    -   `ProjectedAvailable`
    -   `Shortfall`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProductAvailabilityProjectionFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ProductAvailabilityProjectionHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ProductAvailabilityProjectionShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

