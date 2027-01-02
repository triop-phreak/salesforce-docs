---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be65fe7f0b6bb423f230cf3d12bb69dc9dc8c3e2ace9dfcc07fe473ee651b258
title: AnnualEmssnRdctnTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-annualemssnrdctntarget.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-annualemssnrdctntarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29c7c6d5e5efb04570050aabaa85efac6c8771de86f456fb946ed08c67f7eb82
products:
  - Net Zero
---

# AnnualEmssnRdctnTarget

Represents information about the emissions reduction target set by a company for a particular year. This object is available in API version 54.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### EmissionsReductionPercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of emissions reduced from the previous year.

### EmssnIntensityReductionPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of emission intensity reduced from the previous year.

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record is locked or not.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record can be edited or not.
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the annual emissions reduction target record.

### OtherTargetKpiChangePercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The targeted percentage of change in the key performance indicators (KPI) from the base year to the target year.

### OtherTargetKpiInTargetYear

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The key performance indicator (KPI) target to achieve in the target year for the KPI of the parent emissions reduction target record.

### ParentTargetId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The parent target record that’s related to the annual emissions reduction target record. This is a relationship field.
-   **Relationship Name**: ParentTarget
-   **Relationship Type**: Lookup
-   **Refers To**: EmssnReductionTarget

### Scope3GhgCatgTgtEmssnRdctn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The emissions targeted to be reduced in the scope 3 greenhouse gas category in the target year.

### Scope3GhgCatgTgtEmssnRdctnPct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The percentage of scope 3 greenhouse gas emissions targeted to be reduced from the base year to the target year.

### TargetEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The emissions targeted to be reached in the target year.

### TargetEmissionsIntensity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The emissions intensity targeted to be reached in the target year.

### TargetYear

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The year of the annual emissions reduction target record.
-   **Possible values**:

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
    -   `2041`
    -   `2042`
    -   `2043`
    -   `2044`
    -   `2045`
    -   `2046`
    -   `2047`
    -   `2048`
    -   `2049`
    -   `2050`
    -   `2051`
    -   `2052`
    -   `2053`
    -   `2054`
    -   `2055`
    -   `2056`
    -   `2057`
    -   `2058`
    -   `2059`
    -   `2060`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [AnnualEmssnRdctnTargetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AnnualEmssnRdctnTargetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





