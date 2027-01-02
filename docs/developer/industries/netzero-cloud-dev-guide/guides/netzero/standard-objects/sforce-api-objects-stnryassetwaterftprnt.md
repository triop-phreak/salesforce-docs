---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6faf5e3e6f163bb5899094757a185712d87de9228cffeb55dd44f6e54c52d71c
title: StnryAssetWaterFtprnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-stnryassetwaterftprnt.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetwaterftprnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0f5a841530aa8c7225469eb557ae9a0baccd12a86281cd93b377cc8a298b4b0
products:
  - Net Zero
---

# StnryAssetWaterFtprnt

Represents information about the total volume of water from the water activities, such as withdrawal, consumption, or discharge that are related to the stationary assets. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CnsmpIntsVariancePct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage difference between the water consumption intensity and the previous year water consumption intensity of the water footprint.

### DchgIntsVariancePct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage difference between the water discharge intensity and the previous year water discharge intensity of the water footprint.

### EmployeeCnsmpIntsInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's consumed by each employee.

### EmployeeCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**:

### EmployeeDchgIntsInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's discharged by each employee.

### EmployeeWdrwIntsInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's withdrawn by each employee.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the values of this stationary asset water activity becomes invalid.

### ExtremeStressCnsmpPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of water consumption in the extremely high water stress region.

### ExtremeStressWdrwPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of water withdrawal in the extremely high water stress region.

### FlAreaCnsmpIntsInM3M2

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's consumed per square meter (m2) by each floor.

### FlAreaCnsmpIntsInM3Sqft

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's consumed per square feet (sqft) by each floor.

### FlAreaDchgIntsInM3M2

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's discharged per square meter (m2) by each floor.

### FlAreaDchgIntsInM3Sqft

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's consumed per square feet (sqft) by each floor.

### FlAreaWdrwIntsInM3M2

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's withdrawn per square meter (m2) by each floor.

### FlAreaWdrwIntsInM3Sqft

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's withdrawn per square feet (sqft) by each floor.

### FootprintStage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the latest stage in this water footprint life cycle.
-   **Possible values**:

    -   `Completed`
    -   `Data Collection`
    -   `Data Validation`
    -   `Emission Source Confirmation`
    -   `External Audit`
    -   `Internal Audit`

### HighStressCnsmpPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of water consumption in the high water stress region.

### HighStressWdrwPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of water withdrawal in the high water stress region.

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the stationary asset water footprint record and the associated carbon footprint record is locked for editing.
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
-   **Description**: The name of the stationary asset water footprint.

### OccupiedFloorArea

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The building floor area occupied by your organization.

### OccupiedFloorAreaUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the occupied floor area.
-   **Default value**: `sqft`
-   **Possible values**:

    -   `m2`
    -   `sqft`

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PreviousYearWaterFtprntId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The previous year water footprint that's used in calculating the variance of each water activity. This field is a relationship field.
-   **Relationship Name**: PreviousYearWaterFtprnt
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetWaterFtprnt

### ProdtVolumeCnsmpIntsInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's consumed by each product.

### ProdtVolumeDchgIntsInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's discharged by all the products.

### ProdtVolumeWdrwIntsInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The intensity that's calculated in cubic meter (m3) for the water that's withdrawn by all the products manufactured.

### ReportingYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The year in which this water footprint record data is due to be sent to a reporting body.
-   **Possible values**:

    -   `2000`
    -   `2001`
    -   `2002`
    -   `2003`
    -   `2004`
    -   `2005`
    -   `2006`
    -   `2007`
    -   `2008`
    -   `2009`
    -   `2010`
    -   `2011`
    -   `2012`
    -   `2013`
    -   `2014`
    -   `2015`
    -   `2016`
    -   `2017`
    -   `2018`
    -   `2019`
    -   `2020`
    -   `2021`
    -   `2022`
    -   `2023`
    -   `2024`
    -   `2025`
    -   `2026`
    -   `2027`
    -   `2028`
    -   `2029`
    -   `2030`
    -   `2031`
    -   `2032`
    -   `2033`
    -   `2034`
    -   `2035`
    -   `2036`
    -   `2037`
    -   `2038`
    -   `2039`
    -   `2040`

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the values of this stationary asset water activity becomes valid.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The stationary asset environmental source associated with this water footprint. This field is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### TotalConsumptionInMl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The water consumed by all the related water activities.

### TotalCost

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total cost of this water activity.

### TotalDischargeInMl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The water discharge by all the related water activities.

### TotalFloorArea

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total building floor area of your organization.

### TotalFloorAreaUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the total floor area.
-   **Default value**: `sqft`
-   **Possible values**:

    -   `m2`
    -   `sqft`

### TotalStorageDuringPreviousYear

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total water stored during the previous year. This value is measured in cubic meter (m3).

### TotalStorageInMl

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The water reserve available for all the related water activities.

### TotalUnitsManufactured

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total units manufactured by the associated stationary asset.

### TotalWithdrawalInMl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The water withdrawal from all the related water activities.

### WaterInventoryRecCount

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The number of energy use records associated with this water footprint record.

### WdrwIntsVariancePct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage difference between the water withdrawal intensity and the previous year water withdrawal intensity of the water footprint.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [StnryAssetWaterFtprntChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [StnryAssetWaterFtprntFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [StnryAssetWaterFtprntHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [StnryAssetWaterFtprntShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

