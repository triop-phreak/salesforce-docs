---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca0125f4e343ac170f748529bd4b7a31e376c1cd86707e9314c5f619adaf1728
title: DealerProdtSearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-mfgdealerprodtsearchablefield.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgdealerprodtsearchablefield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a07d4eb798d051c814fdd0dcd6f71bc7de3e429344f4e1bc60d063d02eaf4f5
products:
  - Manufacturing
---

# DealerProdtSearchableField

Represents information about dealers selling and, or, servicing products for location-based searches. Helps customers find nearby dealer locations for product purchases and services.  This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()getDeleted()` `search()getUpdated()`

## Fields

### AvailabilityDate

-   **Type**: datetime
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the part is made available for sale or used in the product.

### BusinessBrandId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business brand related to a vehicle model.

    This field is a relationship field.

-   **Relationship Name**: BusinessBrand
-   **Refers To**: BusinessBrand

### BusinessBrandName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the business brand.

### BusinessPartnerType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of dealer that’s associated with a vehicle or its parts.

### BusinessProfile

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business profile related to a dealer's account.

    This field is a relationship field.

-   **Relationship Name**: BusinessProfile
-   **Refers To**: BusinessProfile

### DealerAccount

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account related to a dealer's business profile.

    This field is a relationship field.

-   **Relationship Name**: DealerAccount
-   **Refers To**: Account

### DealerLocation

-   **Type**: text
-   **Properties**: Create, Nillable, Update
-   **Description**: The location of the dealer.

### DealerName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the dealer.

### DealerPhone

-   **Type**: phone
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The phone number of the dealer.

### DealerRating

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rating of the dealer.

### DealerWebsite

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The website of the dealer.

### DiscontinuedDate

-   **Type**: datetime
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: TThe date from when the part can no longer be used or sold.

### HarmonizedSystemCode

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code assigned to the product or a part used in the product for international trade.

### HarmonizedTariffSchedCode

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The tariff schedule code assigned to the product or part for customs classification.

### Industry

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The industry of the dealer.

### IsCertified

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether the accessory part installed in the product is certified.

### IsEnvrPrtcRegCompliant

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether the product is compliant with environment protection regulations.

### MakeName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The make name of a vehicle.

### ManufacturerName

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manufacturer name for the part used in the product.

### ManufacturerPartNumber

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique number assigned by the manufacturer to identify the part.

### ModelName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The model name of a vehicle.

### ModelYear

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The model year of a vehicle.

### ModelYearVersion

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The specific iteration of a product introduced (e.g., 2021.5, 2021.75).

### ProductCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:

### ProductFamily

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique code of a product related to a vehicle model.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product related to a seller product.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProductLineCode

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product category or line associated with the specific part.

### ProductCategoryCode

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The part category code associated with the product.

### ProductName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the product related to a vehicle model.

### RegionName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the region where the dealer operates from.

### SellerProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The seller product related to a product.

    This field is a relationship field.

-   **Relationship Name**: SellerProduct
-   **Refers To**: SellerProduct

### SellerRole

-   **Type**: text
-   **Properties**: Create, Update
-   **Description**: The role of the seller related to the product, such as for sales or for service.

### ServiceTerritoryAddress

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The address of the service territory related to a dealer's business profile.

### ServiceTerritoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service territory related to a dealer's business profile.

    This field is a relationship field.

-   **Relationship Name**: ServiceTerritory
-   **Refers To**: ServiceTerritory

### ServiceTerritoryName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the service territory related to a dealer's business profile.

### TrimType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The trim type of the vehicle model, such as DX, GT, or LS.

### UniversalProductCode

-   **Type**: text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The universal product code (UPC/Barcode) used to track the part.

