---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ba1b789f5f1b4337d613438435ba353f4b78e8459108e25575c35868981bcb2
title: Scope3PcmtSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-scope3pcmtsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-scope3pcmtsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ac3341a420f8da2b1983be7b262f83b119cb67371c757681328a8c5c8c8a40c
products:
  - Net Zero
---

# Scope3PcmtSummary

Represents the amount that the organization spends for an individual procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emission factor from an associated Procurement Emission Factor Item record. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalendarYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The year to which this procurement summary record data corresponds.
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

### CarbonFootprintReportDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date to include in reports and dashboards. The report date can be the reporting end date, the first day of the calendar year in the reporting year, or the current date.

### CurrencyCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The currency code for this procurement summary record.
-   **Default value**: `USD`
-   **Possible values**:

    -   `AED`
    -   `AFN`
    -   `ALL`
    -   `AMD`
    -   `ANG`
    -   `AOA`
    -   `ARS`
    -   `AUD`
    -   `AWG`
    -   `AZN`
    -   `BAM`
    -   `BBD`
    -   `BDT`
    -   `BGN`
    -   `BHD`
    -   `BIF`
    -   `BMD`
    -   `BND`
    -   `BOB`
    -   `BRL`
    -   `BSD`
    -   `BTN`
    -   `BWP`
    -   `BYN`
    -   `BZD`
    -   `CAD`
    -   `CDF`
    -   `CHF`
    -   `CLP`
    -   `CNY`
    -   `COP`
    -   `CRC`
    -   `CSD`
    -   `CUP`
    -   `CVE`
    -   `CZK`
    -   `DJF`
    -   `DKK`
    -   `DOP`
    -   `DZD`
    -   `EGP`
    -   `ERN`
    -   `ETB`
    -   `EUR`
    -   `FJD`
    -   `FKP`
    -   `GBP`
    -   `GEL`
    -   `GHS`
    -   `GIP`
    -   `GMD`
    -   `GNF`
    -   `GTQ`
    -   `GYD`
    -   `HKD`
    -   `HNL`
    -   `HRK`
    -   `HTG`
    -   `HUF`
    -   `IDR`
    -   `ILS`
    -   `INR`
    -   `IQD`
    -   `IRR`
    -   `ISK`
    -   `JMD`
    -   `JOD`
    -   `JPY`
    -   `KES`
    -   `KGS`
    -   `KHR`
    -   `KMF`
    -   `KPW`
    -   `KRW`
    -   `KWD`
    -   `KYD`
    -   `KZT`
    -   `LAK`
    -   `LBP`
    -   `LKR`
    -   `LRD`
    -   `LYD`
    -   `MAD`
    -   `MDL`
    -   `MGA`
    -   `MKD`
    -   `MMK`
    -   `MOP`
    -   `MRU`
    -   `MUR`
    -   `MWK`
    -   `MXN`
    -   `MYR`
    -   `MZN`
    -   `NAD`
    -   `NGN`
    -   `NIO`
    -   `NOK`
    -   `NPR`
    -   `NZD`
    -   `OMR`
    -   `PAB`
    -   `PEN`
    -   `PGK`
    -   `PHP`
    -   `PKR`
    -   `PLN`
    -   `PYG`
    -   `QAR`
    -   `RON`
    -   `RSD`
    -   `RUB`
    -   `RWF`
    -   `SAR`
    -   `SBD`
    -   `SCR`
    -   `SDG`
    -   `SEK`
    -   `SGD`
    -   `SHP`
    -   `SLL`
    -   `SOS`
    -   `SRD`
    -   `STN`
    -   `SYP`
    -   `SZL`
    -   `THB`
    -   `TJS`
    -   `TND`
    -   `TOP`
    -   `TRY`
    -   `TTD`
    -   `TWD`
    -   `TZS`
    -   `UAH`
    -   `UGX`
    -   `USD`
    -   `UYU`
    -   `UZS`
    -   `VES`
    -   `VND`
    -   `VUV`
    -   `WST`
    -   `XAF`
    -   `XCD`
    -   `XOF`
    -   `XPF`
    -   `YER`
    -   `ZAR`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description for this procurement summary record.

### InflationRate

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The current inflation rate if you don’t enter the inflation rate override value.

### InflationRateCalculated

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The inflation rate calculated based on the currency and calendar year of this procurement summary record. This rate is used to adjust emission factors.

### InflationRateOverride

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value to override the current inflation rate.

### IsComplete

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether you’ve entered all the required values.
-   **Default value**: `false`

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the scope 3 procurement summary record is locked for editing because the associated carbon footprint is locked for editing.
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

### PcmtEmssnFctrId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The procurement emissions factor set record that's used to match procurement items with emissions factors. This is a relationship field.
-   **Relationship Name**: PcmtEmssnFctr
-   **Relationship Type**: Lookup
-   **Refers To**: PcmtEmssnFctrSet

### Scope3CrbnFtprntId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The scope 3 carbon footprint record associated with this procurement summary record. This is a relationship field.
-   **Relationship Name**: Scope3CrbnFtprnt
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3CrbnFtprnt

### Scope3EmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The scope 3 emissions source record associated with this procurement summary record. This is a relationship field.
-   **Relationship Name**: Scope3EmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3EmssnSrc

### Scp3EmssnBusinessTravel

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from business travel for all the associated procurement records, included in category 6.

### Scp3EmssnCapitalGood

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the production of capital goods for all the associated procurement records, included in category 2.

### Scp3EmssnDnstrmLeasedAsset

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the downstream leased assets for all the associated procurement records, included in category 13.

### Scp3EmssnDnstrmTrnspDistr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation and distribution of downstream leased assets for all the associated procurement records, included in category 9.

### Scp3EmssnEndLifeSoldProdt

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the end-of-life treatment of sold products for all the associated procurement records, included in category 12.

### Scp3EmssnFranchise

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the operation of franchises for all the associated procurement records, included in category 14.

### Scp3EmssnFuelEnergyActivity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the production of fuels and energy for all the associated procurement records, included in category 3.

### Scp3EmssnInvestment

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from investments for all the associated procurement records, included in category 15.

### Scp3EmssnProcSoldProduct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the processing of sold products for all the associated procurement records, included in category 10.

### Scp3EmssnPurchGoodsService

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the production of purchased goods and services for all the associated procurement records, included in category 1.

### Scp3EmssnUpstrmLeasedAsset

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the operation of upstream leased assets for all the associated procurement records, included in category 8.

### Scp3EmssnUpstrmTrnspDistr

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation and distribution of upstream leased assets for all the associated procurement records, included in category 4.

### Scp3EmssnUseOfSoldProduct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the use of sold products and services for all the associated procurement records, included in category 11.

### Scp3UncatgEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 uncategorized emissions for all the associated procurement records.

### Scp3WasteGenInOper

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the treatment and disposal of generated waste for all the associated procurement records, included in category 5.

### ScpEmssnEmployeeCommuting

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from the transportation of employees for all the associated procurement records, included in category 7.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The stationary asset environmental source record associated with this procurement summary record. This is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### TotalScp3DnstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from downstream activities. This value is calculated by adding the emissions from transportation and distribution of downstream leased assets, processing and use of sold products, end-of-life treatment of sold products, operation of downstream leased assets, operation of franchises, and investments.

### TotalScp3Emissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions for this procurement summary record. This value is calculated based on the associated procurement records.

### TotalScp3UpstrmEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total scope 3 emissions from upstream activities. This value is calculated by adding emissions from the transportation and distribution of upstream leased assets, waste generated in operations, business travel, employee commuting, operation of upstream leased assets, and production of purchased goods and services, capital goods, fuel, and energy.

### TotalSpentAmount

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount spent that's calculated based on the associated procurement records.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [Scope3PcmtSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [Scope3PcmtSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [Scope3PcmtSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [Scope3PcmtSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

