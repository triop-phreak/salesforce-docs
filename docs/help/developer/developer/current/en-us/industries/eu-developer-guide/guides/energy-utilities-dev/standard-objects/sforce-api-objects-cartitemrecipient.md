---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c41b7e4b83ef232b697ab3c304985ef5e5c6474c2a64233cdfad8ecda1c7e4bc
title: CartItemRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-cartitemrecipient.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-cartitemrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f71236e1e51936470faab2d1e8b91b3d7c00e96169681604b00cab72fdf4419
products:
  - Energy and Utilities
---

# CartItemRecipient

Each row represents a service site that receives products or services from a cart. Recipients are associated with specific service points that define the configuration and delivery terms for each site. The cart can be configured by one or more service points. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DistributionArea

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the distribution area where service is available for the site.
-   **Possible values**:

    -   `BirHigh366E`
    -   `BirHigh366G`
    -   `CovHigh365G`
    -   `CovMed365E`
    -   `EdHigh287E`
    -   `EdHigh287G`
    -   `ExeHigh187E`
    -   `ExeMed187G`
    -   `GlaMed288E`
    -   `GlaMed288G`
    -   `LOND, DERBY`—LOND,DERBY
    -   `LonHigh909G`
    -   `LonMed909E`
    -   `NewcHigh367E`
    -   `SouHigh188E`
    -   `SouMed188G`

### EstimatedConsumption

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The estimated monthly consumption in units for the product or service delivered at the service point.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the cart item recipient.

### RecipientType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of recipient for the cart item.
-   **Default value**: `Location`
-   **Possible values**:

    -   `Location`
    -   `Site`
    -   `Subscriber`

### ServiceAddress

-   **Type**: address
-   **Properties**: Filter
-   **Description**: The address where the recipient receives the service.

### ServiceCity

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city where the recipient receives the service.

### ServiceCountry

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where the recipient receives the service.

### ServiceGeocodeAccuracy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the accuracy level of the geocoded address coordinates.
-   **Possible values**:

    -   `Address`
    -   `Block`
    -   `City`
    -   `County`
    -   `ExtendedZip`—Extended Zip
    -   `NearAddress`—Near Address
    -   `Neighborhood`
    -   `State`
    -   `Street`
    -   `Unknown`
    -   `Zip`

### ServiceLatitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The latitude of the location where the recipient receives the service.

### ServiceLongitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The longitude of the location where the recipient receives the service.

### ServicePostalCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code of the address.

### ServiceState

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state where the recipient receives the service.

### ServiceStreet

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The street where the recipient receives the service.

### ServiceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of service delivered at the site.
-   **Possible values**:

    -   `Electricity`
    -   `Energy`
    -   `Gas`
    -   `Water`

### UnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure used to quantify and price the product or service for the recipient. This field is a relationship field.
-   **Relationship Name**: UnitOfMeasure
-   **Refers To**: UnitOfMeasure

### WebCartId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent object associated with the record. This field is a relationship field.
-   **Relationship Name**: WebCart
-   **Relationship Type**: Master-detail
-   **Refers To**: WebCart (the master object)

