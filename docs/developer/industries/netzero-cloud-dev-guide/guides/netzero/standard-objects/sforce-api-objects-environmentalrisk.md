---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a88b7fa59086ccef8ccad53a3e8f5257b24e79a0139fe1c3df910df4744db27
title: EnvironmentalRisk
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-environmentalrisk.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-environmentalrisk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18f3e823ad306b37658a025728ecda34db172119e25ce2613e5b307edafc127e
products:
  - Net Zero
---

# EnvironmentalRisk

Represents information about the risk that the environmental resources create for an organization. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Aquifer

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the groundwater aquifer system.

### BaselineStress

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the baseline stress that is a ratio of total water withdrawals to available renewable surface and groundwater supplies. Water withdrawals include domestic, industrial, irrigation, and livestock consumptive and non-consumptive uses. Available renewable water supplies include the impact of upstream consumptive water users and large dams on downstream water availability. Higher values indicate more competition among users.
-   **Possible values**:

    -   `ExtremelyHigh`—Extremely High (\>80%)
    -   `High`—High (40-80%)
    -   `Low`—Low (\<10%)
    -   `LowToMedium`—Low to Medium (10-20%)
    -   `MediumToHigh`—Medium to High (20-40%)

### BusinessQuantifiedRisk

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The risk that's identified by an organization using the internal tools and processes.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the environmental risk.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MajorBasin

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the major river basin.

### MinorBasin

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the minor river basin.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of this environmental risk.

### OverallRisk

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the total risk that’s calculated by aggregating the selected indicators from the categories, such as physical quantity, quality, and regulatory, and reputation risk. Higher values indicate high environmental risk.
-   **Possible values**:

    -   `ExtremelyHigh`—Extremely High
    -   `High`
    -   `Low`
    -   `LowToMedium`—Low to Medium
    -   `MediumToHigh`—Medium to High

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This field is a relationship field.
-   **Relationship Name**: RecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### RiskType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the type of risk related to the environment.
-   **Possible values**:

    -   `Water`

### UpdateYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the year when the customer has updated the environment risk.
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



- [EnvironmentalRiskFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EnvironmentalRiskHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EnvironmentalRiskShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

