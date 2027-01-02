---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd23d1d233d6ce3783d7809d5c43423f013c0cf05fd0acfe3207046bfbe6cc48
title: StnryAssetWaterActvty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-stnryassetwateractvty.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetwateractvty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b134a36a79e7d645ed2a7e5a036bf23258d7f904acd7654b3ce641cc7fe4ffc
products:
  - Net Zero
---

# StnryAssetWaterActvty

Represents information about the water activities, such as withdrawal, consumption, or discharge that are related to the stationary assets. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivitySourceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of water source that's related to this water activity.
-   **Possible values**:

    -   `FreshWater`—Fresh Water
    -   `GrndWaterNonRenewable`—Ground water - Non-Renewable
    -   `GrndWaterRenewable`—Ground water - Renewable
    -   `RecycledWater`—Recycled Water
    -   `ReusedWater`—Reused Water
    -   `SeaWater`—Sea Water
    -   `ThirdPartyReserve`—Third-Party Reserve

### ActivityType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of water activity related to the stationary asset.
-   **Possible values**:

    -   `Consumption`
    -   `Discharge`
    -   `Withdrawal`

### CostCenter

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The cost center associated with this stationary asset water activity.

### CostPerUnit

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The per unit cost of this water activity.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information that describes the stationary asset water activity.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which the values of this stationary asset water activity become invalid.

### EnvironmentalRiskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The environmental risk associated with this water activity. This field is a relationship field.
-   **Relationship Name**: EnvironmentalRisk
-   **Relationship Type**: Lookup
-   **Refers To**: EnvironmentalRisk

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the stationary asset water activity record and the associated carbon footprint record is locked for editing.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of this stationary asset water activity.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Quantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity of water related to the selected activity type.

### QuantityInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The water quantity that's calculated using the cubic meter (m3) measuring unit.

### QuantityUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for calculating the water quantity.
-   **Default value**: `Liters`
-   **Possible values**:

    -   `Liters`
    -   `M3`—m3
    -   `Megaliters`
    -   `UkGallons`—UK Gallons
    -   `UsGallons`—US Gallons

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This field is a relationship field.
-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### ServiceProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The supplier associated with this water activity. This field is a relationship field.
-   **Relationship Name**: ServiceProvider
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which the values of this stationary asset water activity become valid.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The stationary asset environmental source related to this water activity. This field is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### StnryAssetWaterFtprntId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The water footprint associated with the stationary asset water activity. This field is a relationship field.
-   **Relationship Name**: StnryAssetWaterFtprnt
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetWaterFtprnt

### TotalCost

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total cost of this water activity.

### TreatmentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of activity that's performed for the treatment and discharge of the water.
-   **Possible values**:

    -   `DchgToEnvWoTreat`—Discharge to Environment Without Treatment
    -   `DchgToThirdPartyWoTreat`—Discharge to Third-Party Without Treatment
    -   `Other`
    -   `Primary`
    -   `Secondary`
    -   `Tertiary`

### WaterDataMeasurement

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the mechanism or technique to measure a company's water consumption, discharge, and withdrawal.
-   **Possible values**:

    -   `BestEstimate`—Best Estimate
    -   `DirectMeasurement`—Direct Measurement
    -   `Other`
    -   `SamplingAndExtrapolation`—Sampling and Extrapolation

### WaterFtprntReportDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the water footprint data of the associated stationary asset is due to be sent to a reporting body.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [StnryAssetWaterActvtyChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 65.0)

    - : Change events are available for the object.

- [StnryAssetWaterActvtyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [StnryAssetWaterActvtyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [StnryAssetWaterActvtyShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

