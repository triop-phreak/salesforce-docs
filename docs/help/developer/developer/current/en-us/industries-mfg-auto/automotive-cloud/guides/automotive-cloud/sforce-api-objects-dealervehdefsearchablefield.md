---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebda6c25906a73f8a6eeaf85b995827562d0b4bea67f53046b9141d2c97b8ee7
title: DealerVehDefSearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-dealervehdefsearchablefield.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-dealervehdefsearchablefield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 382fb382db1f6694ced3b0fba967f82517f42119e9bd1bf22d4eb6fee92e3f14
products:
  - Automotive
---

# DealerVehDefSearchableField

Represents information about dealerships selling and, or, servicing vehicles for location-based searches. Helps customers find nearby dealer locations for vehicle-related purchases and services. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `BodyType`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The body type or style of the vehicle, such as hatchback or coupe.

### `BusinessBrandId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business brand related to a vehicle model. This field is a relationship field.
-   **Relationship Name**: BusinessBrand
-   **Refers To**: BusinessBrand

### `BusinessBrandName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the business brand.

### `BusinessPartnerType`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of dealer that’s associated with a vehicle or its parts.

### `BusinessProfileId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business profile related to a dealer's account. This field is a relationship field.
-   **Relationship Name**: BusinessProfile
-   **Refers To**: BusinessProfile

### `DealerAccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account related to a dealer's business profile. This field is a relationship field.
-   **Relationship Name**: DealerAccount
-   **Refers To**: Account

### `DealerLocation`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The location of the dealer.

### `DealerName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the dealer.

### `DealerPhone`

-   **Type**: phone
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The phone number of the dealer.

### `DealerRating`

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rating of the dealer.

### `DealerServices`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The list of services offered by a dealer.

### `DealerWebsite`

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The website of the dealer.

### `FuelSource`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The power source used in a vehicle, such as gasoline or diesel.

### `Industry`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The industry of the dealer.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### `MakeName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The make name of a vehicle.

### `ModelName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The model name of a vehicle.

### `ModelYear`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The model year of a vehicle.

### `ProductCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:

### `ProductFamily`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique code of a product related to a vehicle model.

### `ProductId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product related to a seller product. This field is a relationship field.
-   **Relationship Name**: Product
-   **Refers To**: Product2

### `ProductName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the product related to a vehicle model.

### `RegionName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the region where the dealer operates from.

### `SellerProductId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The seller product related to a product. This field is a relationship field.
-   **Relationship Name**: SellerProduct
-   **Refers To**: SellerProduct

### `SellerRole`

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The role of the seller related to the product, such as for sales or for service.

### `ServiceTerritoryAddress`

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The address of the service territory related to a dealer's business profile.

### `ServiceTerritoryCity`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The city of the service territory related to a dealer's business profile.

### `ServiceTerritoryCountry`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country of the service territory related to a dealer's business profile.

### `ServiceTerritoryCountryCode`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The country code of the service territory related to a dealer's business profile. Possible values are: The default value is `IN`.

-   `IN`—India

### `ServiceTerritoryId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service territory related to a dealer's business profile. This field is a relationship field.
-   **Relationship Name**: ServiceTerritory
-   **Refers To**: ServiceTerritory

### `ServiceTerritoryName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the service territory related to a dealer's business profile.

### `TestDriveVehicleDefinition`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The vehicle definition of a vehicle that's available for a test drive at a dealership.

### `TransmissionSystem`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The transmission type of the vehicle, such as manual or automatic.

### `TrimType`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The trim type of the vehicle model, such as DX, GT, or LS.

### `VehicleDefinitionId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The vehicle definition related to a product. This field is a relationship field.
-   **Relationship Name**: VehicleDefinition
-   **Refers To**: VehicleDefinition

### `VehicleProductName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the vehicle definition related to a vehicle.

### `VehicleServiceType`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The list of work type groups related to a dealer.

