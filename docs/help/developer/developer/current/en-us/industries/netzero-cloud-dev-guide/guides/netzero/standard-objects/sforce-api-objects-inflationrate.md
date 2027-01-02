---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6780d80503f7ca8c40cfbb0ad587068c04fae9de770a6ed31a6bdafa7b0960c9
title: InflationRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-inflationrate.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-inflationrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3970c514159fbcccbfd906d89ba58f80a025c1a2b752cf1f3752260a424bd98b
products:
  - Net Zero
---

# InflationRate

Represents the inflation rates that are used to adjust currency values from one year to another. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalendarYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The year in which this inflation rate is valid.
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

### CurrencyCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The currency for this inflation rate record.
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

### DataSource

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The data source from where the inflation rate was obtained.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier for the inflation rate.

### InflationRate

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual inflation rate that’s used to convert currency values. This rate is calculated based on the difference in the average consumer price index between the previous year and the current year.

### InflationRateUnqKeyIdentifier

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: The unique external identifier for the inflation rate in the currency-calendar year format. This field is unique within your organization.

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
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ReferenceDataLoadLogId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The reference data load log record that's associated with the emissions factor. This field is a relationship field.
-   **Relationship Name**: ReferenceDataLoadLog
-   **Relationship Type**: Lookup
-   **Refers To**: ReferenceDataLoadLog

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the inflation rate record is locked from dataset updates.
-   **Default value**: `false`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InflationRateChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [InflationRateFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [InflationRateHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [InflationRateShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

