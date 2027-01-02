---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f8f639ba37aaace2f9e944d53ea1ed752a2cec0d3b5cb9986a61a3722a45d20
title: SustainabilityUom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustainabilityuom.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilityuom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebaaa593dc22e7f2c3235b5e0bd4371db7ba45a95d054a7714f5e30fe07bbf01
products:
  - Net Zero
---

# SustainabilityUom

Represents information about the additional unit of measure values defined by a customer. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the unit of measure.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the record. For custom units of measure in the FuelTypeSustnUom, StnryAssetEnrgyUse and VehicleAssetEnrgyUse objects, if the NamespacePrefix exists then this value in combination with _NamespacePrefix_\_custom\_ is used; for example, ftPackage_custom_bundle, else, this value in combination with custom\_ is used; for example, custom_bundle.

### IsProductUom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the unit of measure is for a product that the company has procured in its supply chain operations (true) or not (false).

    

-   **Default value**: `false`

### IsStationaryAssetUom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the unit of measure is used in the stationary asset calculations (true) or (not).

    

-   **Default value**: `false`

### IsVehicleAssetUom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the unit of measure is used in vehicle asset calculations (true) or (not).
-   **Default value**: `false`

### IsWasteUom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the unit of measure is used in the waste calculations (true) or (not).
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language associated with this object.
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

### UnitType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of unit used for conversions or calculations.
-   **Possible values**:

    -   `Energy`
    -   `Other`
    -   `Volume`
    -   `Weight`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SustainabilityUomChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [SustainabilityUomFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [SustainabilityUomHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [SustainabilityUomOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [SustainabilityUomShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

