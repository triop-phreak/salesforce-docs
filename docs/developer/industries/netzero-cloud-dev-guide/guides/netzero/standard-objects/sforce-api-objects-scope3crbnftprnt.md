---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81aaf3f8305f649afe80e95942805b642489029d45871556cf4e6de068e76f96
title: Scope3CrbnFtprnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-scope3crbnftprnt.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-scope3crbnftprnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53c5d30ff13775325909663364ba4baf77007acfcf8d7d160f7c09c14187cc00
products:
  - Net Zero
---

# Scope3CrbnFtprnt

Represents the total carbon emissions from scope 3 activities. Carbon footprint quantifies the effect of atmospheric warming, which is represented in metric tonnes of carbon dioxide equivalent (tCO₂e). This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AnnualEmssnInventoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The emissions inventory record for a particular year that’s related to the scope 3 carbon footprint record. This is a relationship field.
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
-   **Description**: The total number of procurement emissions factor set item records and energy use records that are used to calculate emissions.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the values of this carbon footprint record are valid.

### FootprintStage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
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
-   **Description**: Indicates that the scope 3 carbon footprint record and the associated energy use records are locked for editing.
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

### Scope3EmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope 3 emissions source record that’s associated with this carbon footprint record. This is a relationship field.
-   **Relationship Name**: Scope3EmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3EmssnSrc

### Scp3EmssnCapitalGood

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the production of capital goods for all the associated energy use records, included in category 2.

### Scp3EmssnDnstrmLeasedAsset

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the operation of downstream leased assets for all the associated energy use records, included in category 13.

### Scp3EmssnDnstrmTrnspDistr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation and distribution of downstream leased assets for all the associated energy use records, included in category 9.

### Scp3EmssnEmployeeCommuting

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation of employees, included in category 7.

### Scp3EmssnEndLifeSoldProdt

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the end-of-life treatment of sold products, included in category 12.

### Scp3EmssnFranchise

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the operation of franchises, included in category 14.

### Scp3EmssnFuelEnergyActivity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the production of fuels and energy, included in category 3.

### Scp3EmssnInvestment

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from investments, included in category 15.

### Scp3EmssnProcSoldProduct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the processing of sold products, included in category 10.

### Scp3EmssnPurchGoodsService

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the production of purchased goods and services, included in category 1.

### Scp3EmssnUpstrmLeasedAsset

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the operation of upstream leased assets, included in category 8.

### Scp3EmssnUpstrmTrnspDistr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation and distribution of upstream leased assets, included in category 4.

### Scp3EmssnUseOfSoldProduct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the use of sold products and services, included in category 11.

### Scp3UncatgEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 uncategorized emissions for all the associated procurement emission factor sets.

### Scp3WasteGenInOper

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the treatment and disposal of generated waste, included in category 5.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the values of this carbon footprint record are valid.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The stationary asset environmental source record associated with this carbon footprint record. This is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### SuplScope3Emission

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions value that’s added to the calculated total scope 3 emissions value

### SupplDnstrmLsdAst

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from downstream leased assets value that is added to the calculated scope 3 emissions from downstream leased assets.

### SupplEndLifeTreatSoldPrdct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from end-life treatment of sold product value that is added to the calculated scope 3 emissions from end-life treatment of sold products.

### SupplFuelEnrgyRelaActv

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from fuel and energy-related activity value that is added to the calculated scope 3 emissions from fuel and energy-related activities.

### SupplProcessingSoldPrdct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from processing sold products value that is added to the calculated scope 3 emissions from processing sold products.

### SupplPurchGoodSrvcs

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from purchased goods services value that is added to the calculated scope 3 emissions from purchased goods services.

### SupplScp3EmssnBizTravl

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from business travel value that is added to the calculated scope 3 emissions from business travel.

### SupplScp3EmssnCptlGoods

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from capital goods value that is added to the calculated scope 3 emissions from capital goods.

### SupplScp3EmssnDnstrmTrnspDstr

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from downstream transportation distribution value that is added to the calculated scope 3 emissions from downstream transportation distribution.

### SupplScp3EmssnEmpComut

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from employee commuting value that is added to the calculated scope 3 emissions from employee commuting.

### SupplScp3EmssnFranch

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from franchise value that is added to the calculated scope 3 emissions from franchises.

### SupplScp3EmssnInvestments

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from investments value that is added to the calculated scope 3 emissions from investments.

### SupplScp3EmssnWstGenOper

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from waste generated in operations value that is added to the calculated scope 3 emissions from waste generated in operations.

### SupplScp3UncatgEmssn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 uncategorized emissions value that is added to the calculated scope 3 uncategorized emissions.

### SupplUpstrmLsdAst

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from upstream leased assets value that is added to the calculated scope 3 emissions from upstream leased assets.

### SupplUpstrmTrnspDstr

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from upstream transportation distribution value that is added to the calculated scope 3 emissions from upstream transportation distribution.

### SupplUseSoldPrdct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 3 emissions from use of sold products value that is added to the calculated scope 3 emissions from use of sold products.

### TotScope3EmissionsInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions for this carbon footprint record. This value is calculated based on categorized, uncategorized, and supplemental scope 3 emissions.

### TotalScp3DnstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from downstream activities. This value is calculated by adding the emissions from transportation and distribution of downstream leased assets, processing and use of sold products, end-of-life treatment of sold products, operation of downstream leased assets, operation of franchises, and investments.

### TotalScp3EmssnBusTrvl

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from energy consumption and procurement for business travel, included in category 6.

### TotalScp3UpstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from upstream activities. This value is calculated by adding the emissions from transportation and distribution of upstream leased assets, waste generated in operations, business travel, employee commuting, operation of upstream leased assets, and production of purchased goods and services, capital goods, fuel, and energy.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [Scope3CrbnFtprntChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [Scope3CrbnFtprntFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [Scope3CrbnFtprntHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [Scope3CrbnFtprntShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

