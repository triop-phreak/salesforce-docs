---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d786154ec3e02054fdd1ddb582929a0d8d7e58841af4087d792e861f0b10a0d0
title: CrbnCreditAlloc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-crbncreditalloc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-crbncreditalloc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fce4dd28e4daf3d7fa5cf6c9bdb0d30aab481a8e3dd963cf706d026fd0876f6d
products:
  - Net Zero
---

# CrbnCreditAlloc

Represents information about how the carbon credits are allocated by an organization to offset their emissions. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllocatedCarbonCrCost

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount spent on carbon credits to offset the emissions.

### AnnualEmssnInventoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The annual emissions inventory associated with the carbon credit allocation. This field is a relationship field.
-   **Relationship Name**: AnnualEmssnInventory
-   **Relationship Type**: Lookup
-   **Refers To**: AnnualEmssnInventory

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
-   **Description**: The name of the carbon credit allocation.

### NetEmissionsInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The remaining emissions that couldn't be offset for the annual emissions inventory.

### NetScope1EmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The remaining scope 1 emissions that couldn't be offset for the annual emissions inventory.

### NetScope2EmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The remaining scope 2 emissions that couldn't be offset for the annual emissions inventory.

### NetScope3EmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Total remaining scope 3 emissions that couldn't be offset.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Scp1CrbnCrAllocInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon credits allocated to the scope 1 emissions inventory.

### Scp2CrbnCrAllocInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon credits allocated to the scope 2 emissions inventory.

### Scp3CrbnCrAllocInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon credits allocated to the scope 3 emissions inventory.

### TotalCrbnCrAllocInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The carbon credits allocated for the annual emissions inventory.

### TotalEmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total emissions derived from the annual emissions inventory that an organization can offset.

### TotalScope1EmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions that can be offset.

### TotalScope2EmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 2 emissions that can be offset.

### TotalScope3EmssnInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 3 emissions that can be offset.

### Year

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The year when the carbon credit was allocated.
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



- [CrbnCreditAllocFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CrbnCreditAllocHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



