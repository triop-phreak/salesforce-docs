---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cddae752efaac8e81fa6e3119b817367cca5339f1579f86f753c98f96257f54
title: VehicleAssetCrbnFtprnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-vehicleassetcrbnftprnt.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-vehicleassetcrbnftprnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a2ec8ccaf84cd8762bed25731e050aae8959d4bffbf84c05ed815f58b30eae5
products:
  - Net Zero
---

# VehicleAssetCrbnFtprnt

Represents the total carbon emissions from vehicles. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e). This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AnnualEmssnInventoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The emissions inventory record for a particular year that’s related to the vehicle asset carbon footprint record. This is a relationship field.
-   **Relationship Name**: AnnualEmssnInventory
-   **Relationship Type**: Lookup
-   **Refers To**: AnnualEmssnInventory

### AuditApprovalStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of audit approval of this carbon footprint record.
-   **Possible values**:

    -   `Approved`
    -   `Pending Approval`

### CarbonInventoryRecordCount

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The number of energy use records associated with this carbon footprint record.

### Ch4EmissionsInKg

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CH4 emissions that are calculated for this energy use record.

### Co2EmissionsInKg

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The CO2 emissions that are calculated for this energy use record.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the values of this carbon footprint record are valid.

### FootprintStage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The workflow stage for this carbon footprint record.
-   **Possible values**:

    -   `Completed`
    -   `Data Collection`
    -   `Data Validation`
    -   `Emission Source Confirmation`
    -   `External Audit`
    -   `Internal Audit`

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the vehicle asset carbon footprint record and the associated energy use records are locked for editing.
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
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ReportingDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when this carbon footprint record data is due to be sent to a reporting body.

### ReportingYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The year in which this carbon footprint record data is due to be sent to a reporting body.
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

### Scp3EmssnBusTravl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from business travel that is included in category 6 of the related carbon footprint record or the override values.

### Scp3EmssnDnstrmLsdAst

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from downstream leased assets that are included in category 13 of the related carbon footprint record or the override values.

### Scp3EmssnDnstrmTrnspDstr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation and distribution of downstream assets that are included in category 9 of the related carbon footprint record or the override value.

### Scp3EmssnEmpComut

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the employee commuting that is included in category 7 of the related carbon footprint record or the override value.

### Scp3EmssnFuelEnrgy

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions, measured in metric tons, from producing fuel and energy. These emissions are included in the category 3 of the related carbon footprint record or the override values.

### Scp3EmssnUpstrmTrnspDstr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation and distribution of upstream leased assets that are included in category 4 of the related carbon footprint record or the override value.

### Scp3UncategorizedEmssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from uncategorized sources in the related carbon footprint record or the override value.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the values of this carbon footprint record are valid.

### SuplScope1Emissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 1 emissions value that’s added to the calculated total scope 1 emissions value.

### SuplScope2LocationBasedEmssn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 2 location-based emissions value that’s added to the calculated total scope 2 location-based emissions value.

### SuplScope2MarketBasedEmssn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 2 market-based emissions value that’s added to the calculated total scope 2 market-based emissions value.

### SuplScope3DnstrmEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions value from downstream activities that’s added to the calculated total scope 3 emissions value.

### SuplScope3UpstrmEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions value from upstream activities that’s added to the calculated total scope 3 emissions value.

### TotFuelCnsmpInGallons

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total fuel consumed in gallons. This value is calculated based on all the associated energy use records.

### TotFuelCnsmpInLiters

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total fuel consumed in liters. This value is calculated based on all the associated energy use records.

### TotScope1EmissionsInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 1 emissions from all the associated energy use records and supplemental emissions.

### TotScope2LocBasedEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 2 emissions value that’s calculated based on the location-based data of grid emissions.

### TotScope2MktBasedEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 2 emissions value that's calculated based on the utility-provided emissions data and allocated renewable energy.

### TotalScp3DnstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from downstream activities. This value is calculated based on the scope 3 downstream emission values and supplemental scope 3 downstream emission values of all the associated energy use records.

### TotalScp3UpstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from upstream activities. This value is calculated based on the scope 3 upstream emission values and supplemental scope 3 upstream emission values of all the associated energy use records.

### VehicleAssetEmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The vehicle asset emissions source record associated with this carbon footprint record. This is a relationship field.
-   **Relationship Name**: VehicleAssetEmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: VehicleAssetEmssnSrc

### VehicleType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The vehicle type for this carbon footprint record.
-   **Possible values**:

    -   `Company Shuttle`
    -   `Fleet Vehicle`
    -   `Other`
    -   `Private Jet`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [VehicleAssetCrbnFtprntChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [VehicleAssetCrbnFtprntFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [VehicleAssetCrbnFtprntHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [VehicleAssetCrbnFtprntShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

