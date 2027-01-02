---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbd1090bf1032413b09e1485fd1382d1900259d2d05c061bf2f660caa9cf1383
title: ServicePoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-servicepoint.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-servicepoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18085ee823977f396faddbf92e544e32843635599b4f60e67d48c0a67e1f337c
products:
  - Energy and Utilities
---

# ServicePoint

Represents an entry point for services to a premises. The service provided to each service point is separately metered (or measured). Useful for energy services including electricity, water and gas services. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the service point was activated

### AirPressureArea

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The group of service points according to regions with similar air pressures where the service point is located.

### AverageMonthlyUsage

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The average monthly usage of the commodity being distributed through this service point

### CalorificValueDistrict

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The group of service points according to regions with similar calorific values where the service point is located.

### DisconnectDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the service point was disconnected from the grid

### DisconnectReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the reason a commodity service has been disconnected.

### Distributor

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The distributor supplying service to the premises.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number that is used as an external identifier for the Service Point.

### FieldServiceClass

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the classification of the service point for field service.
-   **Possible values**:

    -   `Lines`
    -   `Meter`
    -   `Transformer`

### GasPressureArea

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The group of service points according to regions with similar gas pressures where the service point is located.

### InstallationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of meter installation at this service point. This field may be used by field service technicians when determining the correct crew to work on a job at this service point.
-   **Possible values**:

    -   `High Voltage`
    -   `Multi Meter`
    -   `Smart Meter`

### IsOkToEnter

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a field service representative has the permission to enter the premises for reading the meter or other field service activities
-   **Default value**: `false`

### IsPremisesInfoOverridden

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the details on the premises are overridden by the corresponding details on the service point.
-   **Default value**: `false`

### LoadProfile

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the kind of load profile for the service point.
-   **Possible values**:

    -   `High Load`
    -   `Nighttime Load`
    -   `Residential Load`

### MarketIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:

### MeterReadInstructions

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Market Identifier value from an external system.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**:

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The name of the Service Point. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PremisesId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Premise associated with the Service Point. This field is a relationship field.
-   **Relationship Name**: Premises
-   **Refers To**: Location

### ReconnectDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the service was reconnected

### ReconnectReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason that the service was reconnected.

### ServiceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of service being delivered at this service point.
-   **Possible values**:

    -   `Electricity`
    -   `Gas`
    -   `Water`

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the Service Point.
-   **Possible values**:

    -   `Abolished`
    -   `Active`
    -   `Disconnected`

### TemperatureArea

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The group of service points according to regions with similar air temperatures where the service point is located.

### UtilityProvider

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The utility or energy provider supplying service to the premises.

### VoltageLevel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The level of voltage supplied to a service point through the installed electric meter

### WaterPressureArea

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The group of service points according to regions with similar water pressures where the service point is located.

