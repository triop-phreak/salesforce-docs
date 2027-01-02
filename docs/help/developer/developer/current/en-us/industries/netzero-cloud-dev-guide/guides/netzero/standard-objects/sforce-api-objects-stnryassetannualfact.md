---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e7b5ad919e01e872a60d17988c2a200efee764ec68bb969ecd9c8e22b0c662e
title: StnryAssetAnnualFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-stnryassetannualfact.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-stnryassetannualfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01eabbf67faaa62d103f1af7182488821cbc2931927f1d77a55e4546d4ca46ba
products:
  - Net Zero
---

# StnryAssetAnnualFact

Represents the information about stationary assets and their types, which is used to quantify the related intensity. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicableYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the year that's applicable to the stationary asset annual fact.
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

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information about the stationary asset.

### EmployeeCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The count of employees that are associated with the stationary asset.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the stationary asset master data.

### OccupiedFloorArea

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The floor area in a building that's occupied by an organization. This value is used in the associated stationary asset water footprint or its water activities.

### OccupiedFloorAreaUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure to calculate the occupied floor area.
-   **Default value**: `sqft`
-   **Possible values**:

    -   `m2`
    -   `sqft`

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This field is a relationship field.
-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### Revenue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The revenue generated from the associated stationary asset.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the environmental source that's associated with the stationary asset. This field is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### TotalFloorArea

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total floor area in a building for an organization. This value is used in the associated stationary asset water footprint or its water activities.

### TotalFloorAreaUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure to calculate the total floor area.
-   **Default value**: `sqft`
-   **Possible values**:

    -   `m2`
    -   `sqft`

### TotalUnitsManufactured

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total units manufactured by the associated stationary asset.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [StnryAssetAnnualFactFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [StnryAssetAnnualFactHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





