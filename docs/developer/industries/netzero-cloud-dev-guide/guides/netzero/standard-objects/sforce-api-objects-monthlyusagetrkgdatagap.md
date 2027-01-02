---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ff5c734d7c59e31923f0e45da52ea5dfd3e5ae498d7693d73001817742a6f0e
title: MonthlyUsageTrkgDataGap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-monthlyusagetrkgdatagap.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-monthlyusagetrkgdatagap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e947a245deef7c90ee4aacaa49a45ba28f784bbf3f97398256c3f7dcac69a6f
products:
  - Net Zero
---

# MonthlyUsageTrkgDataGap

Represents a gap in the tracking of fuel usage data for the month. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DataGap

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The gap in the fuel usage data of a stationary asset for a month.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Month

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The month in which this data gap is recorded.
-   **Possible values**:

    -   `April`
    -   `August`
    -   `December`
    -   `February`
    -   `January`
    -   `July`
    -   `June`
    -   `March`
    -   `May`
    -   `November`
    -   `October`
    -   `September`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SourceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The source record that stores the details of the asset that consumes the fuel. This field is a polymorphic relationship field.
-   **Relationship Name**: SourceObject
-   **Refers To**: Scope3EmssnSrc, StnryAssetEnvrSrc, VehicleAssetEmssnSrc

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of data gap to track.
-   **Default value**: `FuelConsumption`
-   **Possible values**:

    -   `FuelConsumption`—Fuel Consumption

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the data gap.
-   **Default value**: `ESG`
-   **Possible values**:

    -   `ESG`—Environment, Social, and Governance

### Value

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The values of the data gap type to track.

### Year

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The year in which this data gap is recorded.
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
    -   `2061`
    -   `2062`
    -   `2063`
    -   `2064`
    -   `2065`
    -   `2066`
    -   `2067`
    -   `2068`
    -   `2069`
    -   `2070`
    -   `2071`
    -   `2072`
    -   `2073`
    -   `2074`
    -   `2075`
    -   `2076`
    -   `2077`
    -   `2078`
    -   `2079`
    -   `2080`
    -   `2081`
    -   `2082`
    -   `2083`
    -   `2084`
    -   `2085`
    -   `2086`
    -   `2087`
    -   `2088`
    -   `2089`
    -   `2090`
    -   `2091`
    -   `2092`
    -   `2093`
    -   `2094`
    -   `2095`
    -   `2096`
    -   `2097`
    -   `2098`
    -   `2099`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MonthlyUsageTrkgDataGapHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [MonthlyUsageTrkgDataGapShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

