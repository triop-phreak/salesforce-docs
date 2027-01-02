---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57bd44c97e6c44f7a10f6b5e6bd8d1a0398c01ab7080aa93367c328ade001b7a
title: FuelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-fueltype.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-fueltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd07bc5a40ca990a06f6c1bd725a65768c1ca4aa8fe6ba0d654b7739f662fb8e
products:
  - Net Zero
---

# FuelType

Represents information about the additional fuel types defined by a customer.This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The developer name of the record.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the record. For custom fuels in the FuelTypeSustnUom, StnryAssetEnrgyUse, and VehicleAssetEnrgyUse objects, if the NamespacePrefix exists then this value in combination with _NamespacePrefix_\_custom\_ is used; for example, ft_package_custom_wood, else, this value in combination with custom\_ is used; for example, custom_wood.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the fuel type is active and can be used (`true`) or not (`false`).
-   **Default value**: `false`

### IsStationaryAssetFuel

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the fuel is used in stationary assets (`true`) or not (`false`).
-   **Default value**: `false`

### IsVehicleAssetFuel

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the fuel is used in a vehicle asset (`true`) or not (`false`).
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language associated with this record.
-   **Possible values**:

    -   `da`—Danish
    -   `de`—German
    -   `en_US`—English
    -   `es`—Spanish
    -   `es_MX`—Spanish (Mexico)
    -   `fi`—Finnish
    -   `fr`—French
    -   `it`—Italian
    -   `ja`—Japanese
    -   `ko`—Korean
    -   `nl_NL`—Dutch
    -   `no`—Norwegian
    -   `pt_BR`—Portuguese (Brazil)
    -   `ru`—Russian
    -   `sv`—Swedish
    -   `th`—Thai
    -   `zh_CN`—Chinese (Simplified)
    -   `zh_TW`—Chinese (Traditional)

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label assigned to this object.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object. Limit: 15 characters.

