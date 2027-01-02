---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea049967ff3de50e686682f3623b7b42dcc6b91595091c1f16b408caab43b05b
title: RentalCarEnrgyUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-rentalcarenrgyuse.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-rentalcarenrgyuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cda9f4779b6c1bbf839b9bcf684c4dc2b6632e3ad7b6afe5de245ccdc0d2843
products:
  - Net Zero
---

# RentalCarEnrgyUse

Represents the energy consumption related to rental cars. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CarbonFootprintReportDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the carbon footprint data of the associated stationary asset is due to be sent to a reporting body.

### Ch4EmissionsInKg

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CH4 emissions that are calculated for this energy use record.

### Co2EmissionsInKg

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CO2 emissions that are calculated for this energy use record.

### CostCenter

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The cost center associated with this energy use record.

### Distance

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The distance travelled by the rental car.

### DistanceUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the distance travelled.
-   **Default value**: `Kilometers`
-   **Possible values**:

    -   `Kilometers`
    -   `Miles`

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the values of this energy use record are valid.

### FuelEfficiencyInLkm

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The fuel efficiency of the vehicle in liters for every 100 kilometers that's calculated based on the selected emission factors.

### FuelEfficiencyInMpg

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The fuel efficiency of the vehicle in miles per gallon that's calculated based on the selected emission factors.

### FuelType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of fuel consumed for this energy use record.
-   **Possible values**:

    -   `AutogasLPG`—Autogas/LPG
    -   `Biodiesel`
    -   `CompressedNaturalGasCNG`—Compressed Natural Gas (CNG)
    -   `Diesel`
    -   `Electricity`
    -   `Ethanol`
    -   `Gasoline`

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the rental car energy use record is locked for editing because the associated carbon footprint is locked for editing.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### N2oEmissionsInKg

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The N2O emissions that are calculated for this energy use record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this energy use record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RentalCarCompanyCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code that identifies the rental car company.

### RentalCarCompanyName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the rental car company.

### RentalCarEmssnFctrId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference data that contains the rental car emission factors necessary to complete the calculations. This is a relationship field.
-   **Relationship Name**: RentalCarEmssnFctr
-   **Relationship Type**: Lookup
-   **Refers To**: RentalCarEmssnFctr

### Scope3CrbnFtprntId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope 3 carbon footprint record that's associated with this energy use record. This is a relationship field.
-   **Relationship Name**: Scope3CrbnFtprnt
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3CrbnFtprnt

### Scope3EmissionsInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions in metric tonnes of carbon dioxide equivalent.

### Scope3EmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The scope 3 emission source that's associated with this energy use record. This is a relationship field.
-   **Relationship Name**: Scope3EmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3EmssnSrc

### Scope3GhgCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the scope 3 GHG category for the total scope 3 emissions related to the energy use.
-   **Possible values**:

    -   `BusinessTravel`—Business Travel
    -   `EmployeeCommuting`—Employee Commuting

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the values of this energy use record are valid.

### SuplScope3Emissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions value that’s added to the calculated total scope 3 emissions value.

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The supplier related to this record. This is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### TotalFuelConsumptionInGal

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total fuel consumed in gallons.

### TotalFuelConsumptionInLiter

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The fuel consumption and the fuel consumption unit are prioritized over the aircraft fuel economy value and the aircraft fuel economy unit when calculating this value.

### TravelerName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the traveler.

### VendorProvidedEmissionsInTco2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The scope 3 emissions provided by the vendor for the rental car booking or the aggregate details for multiple bookings. This emissions value overrides the calculated total scope 3 emissions.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RentalCarEnrgyUseChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [RentalCarEnrgyUseFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [RentalCarEnrgyUseHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [RentalCarEnrgyUseShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

