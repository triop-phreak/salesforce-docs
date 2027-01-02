---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59929fa96d242f9d607b91e2dee76a41bcebe63d65893808f0601f29ef77e3da
title: ApplicationFormSellerItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-applicationformselleritem.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-applicationformselleritem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f9099397dcdffb62006d9c695dedcd607500f0d5d55f5c52e7b0fc970994b7e
products:
  - Financial Services
---

# ApplicationFormSellerItem

Represents a junction between an application form and a seller product. This object is available in API version 61.0 and later. Available with Digital Lending permission set.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationFormProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The product that's being applied for in the application. For example, home loan or auto loan.

  This field is a relationship field.

- **Relationship Name**: ApplicationFormProduct
- **Relationship Type**: Master-detail
- **Refers To**: ApplicationFormProduct (the master object)

### BuiltUpArea

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The built-up area of the property.

### BuiltUpAreaUnit

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the unit of measure for the built-up area.
- **Possible values**:

  - `Sq. Feet`
  - `Sq. Metres`

### ConstructionStage

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the construction stage of the property.
- **Possible values**:

  - `Constructed`
  - `New`
  - `Under Construction`

### EngineNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The engine number of the vehicle.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed this record.

### Make

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The make of the seller item.

### Mileage

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The mileage of the seller item.

### Model

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The model of the seller item.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-generated string assigned to the seller item record.

### PartyFinancialAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The information about the financial asset owned by an individual or account.

  This field is a relationship field.

- **Relationship Name**: PartyFinancialAsset
- **Relationship Type**: Lookup
- **Refers To**: PartyFinancialAsset

### Price

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The price of the product.

### PropertyAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The address of the property.

### PropertyAge

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The age of the property.

### PropertyCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The city of the property.

### PropertyCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country of the property.

### PropertyGeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the level of accuracy of the property's geographical coordinates compared with its physical address.
- **Possible values**:

  - `Address`
  - `Block`
  - `City`
  - `County`
  - `ExtendedZip`
  - `NearAddress`
  - `Neighborhood`
  - `State`
  - `Street`
  - `Unknown`
  - `Zip`

### PropertyLatitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The latitude of the property.

### PropertyLongitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The longitude of the property.

### PropertyPostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The postal code of the property.

### PropertyState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The state of the property.

### PropertyStreet

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The street of the property

### PropertyUnitIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unit identifier of the property.

### ReferenceObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product that the applicant has shown interest in buying. For example, a home or vehicle.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceObject
- **Relationship Type**: Lookup
- **Refers To**: Asset, Product2, VendorProject

### ScheduledDeliveryDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The delivery date of the product to the applicant.

### SellerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The seller ID of the seller item.

  This field is a relationship field.

- **Relationship Name**: Seller
- **Relationship Type**: Lookup
- **Refers To**: Account

### Trim

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The trim type of the seller item.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of product.
- **Possible values**:

  - `Appartment`
  - `Bus`
  - `Condo`
  - `House`
  - `Vehicle`

### VehicleIdentificationNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique identifier for the vehicle.

### VehicleRegistrationNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The registration number of the vehicle.

### Year

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The year when the seller item was manufactured.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationFormSellerItemChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ApplicationFormSellerItemFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ApplicationFormSellerItemHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
