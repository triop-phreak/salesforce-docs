---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f484b35c77bcc8be1027b6c9fc6e02496f7fb90860b6df27792f130ad7ce37fa
title: StnryAssetWtrFtprntItm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-stnryassetwtrftprntitm.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetwtrftprntitm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29c0b137688845a4aae84cb9b9bfc771bae0451256b5892f13b63eb66b5445ff
products:
  - Net Zero
---

# StnryAssetWtrFtprntItm

Represents information about the total volume of water from each water activity, such as withdrawal, consumption, or discharge related to the stationary assets. Each water activity is a child record of the stationary asset water footprint object. This object is available in API version 56.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Fields

### ActivitySourceType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the type of water source that's related to the water activity of this stationary asset item.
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
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the type of water activity related to the stationary asset.
-   **Possible values**:

    -   `Consumption`
    -   `Discharge`
    -   `Withdrawal`

### BaselineWaterStress

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the baseline values that identifies the water stress level.
-   **Possible values**:

    -   `ExtremelyHigh`—Extremely High (\>80%)
    -   `High`—High (40-80%)
    -   `Low`—Low (\<10%)
    -   `LowToMedium`—Low to Medium (10-20%)
    -   `MediumToHigh`—Medium to High (20-40%)

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the stationary asset water footprint item and the associated carbon footprint record is locked for editing.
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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the stationary asset water footprint item.

### ParentWaterFootprintId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The parent water footprint record associated with this water footprint item. This field is a relationship field.
-   **Relationship Name**: ParentWaterFootprint
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetWaterFtprnt

### PrevYearWtrFtprntItemId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The previous year water footprint item record related to this footprint item. This field is a relationship field.
-   **Relationship Name**: PrevYearWtrFtprntItem
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetWtrFtprntItm

### QuantityInMl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The quantity of water related to the selected activity type.

### RecordTypeId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: This field is a relationship field.
-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### TotalCost

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total cost of the water activity related to this stationary asset item.

### TreatmentType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The type of activity that's performed for the treatment and discharge of the water.
-   **Possible values**:

    -   `DchgToEnvWoTreat`—Discharge to Environment Without Treatment
    -   `DchgToThirdPartyWoTreat`—Discharge to Third-Party Without Treatment
    -   `Other`
    -   `Primary`
    -   `Secondary`
    -   `Tertiary`

### WaterActivityPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of the total usage that's attributed to the water activity.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [StnryAssetWtrFtprntItmChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 65.0)

    - : Change events are available for the object.

- [StnryAssetWtrFtprntItmFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [StnryAssetWtrFtprntItmHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





