---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acf650ef55e0822ad33203d4ce5501de27456f30e0a4b503803256facbc10f84
title: VehicleDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-vehicledefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-vehicledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3bba19e77e16e0845390699ff4f9cdeeee41877de6dbb380062af7b14510ec4
products:
  - Automotive
---

# VehicleDefinition

Represents information about a typical vehicle model. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AccelerationTime`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The acceleration time of the vehicle model.

### `AuxiliaryBatteryType`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of auxiliary battery used in the vehicle model.

### `BatteryCapacity`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The capacity of the battery fitted in the vehicle model.

### `BodyType`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The body type of the vehicle model.

### `CombinedFuelEconomy`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The overall fuel consumption, which is the total of urban and extra-urban fuel consumption.

### `CurbWeight`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The weight of the vehicle model without any payload, such as fuel, passengers, cargo, and so on.

### `DoorCount`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of doors in the vehicle model.

### `DoorStyle`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The style of doors in a vehicle. Use this field because the field DoorStyleType will be deprecated soon.

### `DoorStyleType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The door style of the vehicle model. Possible values are:

-   `Butterfly`
-   `GullWing`—Gull Wing
-   `Regular`
-   `Scissor`

### `DrivetrainSystem`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The drivetrain system implemented in the vehicle. Use this field because the field DrivetrainType will be deprecated soon.

### `DrivetrainType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The drivetrain system implemented in the vehicle model. Possible values are:

-   `AWD`
-   `FWD`
-   `FourWD`—4WD
-   `RWD`

### `EmissionStandard`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The emission standard applicable to the vehicle model.

### `EngineCubicCapacity`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The engine capacity of the vehicle model.

### `EngineName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The engine used in the vehicle model.

### `ExternalReferenceNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of the vehicle model. This is an external ID.

### `ExtraUrbanFuelEconomy`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The fuel consumption in the country roads and motorways driving environment.

### `FuelSource`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The power source used in the vehicle. Use this field because the field FuelType will be deprecated soon.

### `FuelTankCapacity`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The fuel tank capacity of the vehicle model.

### `FuelType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The power source used in the vehicle model. Possible values are: `Battery`, `CNG`, `Diesel`, `Gasoline`, or `Hybrid`.

### `GeoCountryId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country associated with the vehicle model’s specifications. This field is a relationship field.
-   **Relationship Name**: GeoCountry
-   **Relationship Type**: Lookup
-   **Refers To**: GeoCountry

### `Height`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The height of the vehicle model.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### `Length`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The length of the vehicle model.

### `MainBatteryType`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of main battery used in the vehicle model.

### `MaximumBatteryRange`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The distance the vehicle model can run with the available battery capacity.

### `MaximumGrossWeight`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The weight of the vehicle model with the maximum payload that it can carry.

### `MaximumTorque`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum torque of the vehicle model.

### `MinimumBatteryRange`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The minimum range of the battery for the vehicle model.

### `ModelCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code of the vehicle model.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the vehicle model.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### `ProductId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Product record associated with the vehicle model. This field is a relationship field.
-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### `TopSpeed`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The highest speed that the vehicle model can achieve.

### `TotalPower`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum power that the vehicle model can deliver.

### `TransmissionSystem`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The transmission system implemented in the vehicle. Use this field because the field TransmissionType will be deprecated soon.

### `TransmissionType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The transmission type of the vehicle model. Possible values are: `Automatic`, or `Manual`.

### `UrbanFuelEconomy`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The fuel consumption in the city driving environment.

### `VariantName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The variant name associated with the vehicle model.

### `VehicleClass`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The classification of the vehicle model.

### `Wheelbase`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The wheelbase of the vehicle model.

### `Width`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The width of the vehicle model.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [VehicleDefinitionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm) (API Version 66.0): Change events are available for the object.
-   [VehicleDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [VehicleDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

