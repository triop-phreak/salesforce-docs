---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 353e2efc9c7829e6633bf4ed23cbe5c4c309969b610a3a1b4ae4e2a4735adc7a
title: OtherEmssnFctrSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-otheremssnfctrset.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-otheremssnfctrset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fea84270d67a0372ed329dccc45bb8728cd538c77db07b36033329fbf5669026
products:
  - Net Zero
---

# OtherEmssnFctrSet

Represents a collection of emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Ch4GlblWarmingPot

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value that's used to convert the CH4 emissions into their equivalent CO2 emissions.

### EmissionFactorDataSource

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The source of the emissions factor reference data.

### EmissionFactorUpdateYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The year in which this reference data for the emissions factor was most recently updated.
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

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier for the emissions factor.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### N2oGlblWarmingPot

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value that's used to convert the N2O emissions into their equivalent CO2 emissions.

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

### ReferenceDataLoadLogId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The reference data load log record that's associated with the emissions factor. This field is a relationship field.
-   **Relationship Name**: ReferenceDataLoadLog
-   **Relationship Type**: Lookup
-   **Refers To**: ReferenceDataLoadLog

### RefrigerantLeakageRtInKgItKwh

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The leakage rate of the refrigerant used for cooling the data center's computing equipment.

### RefrigerantLeakageRtInKgM2

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual average leakage rate of the refrigerant for the occupied building space in kilograms of refrigerant per square meter. This leakage rate is used to estimate the refrigerant consumption in the office space. This value is calculated if you enter the Refrigerant Leakage Rate (kg/sqft) value.

### RefrigerantLeakageRtInKgSqft

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual average leakage rate of the refrigerant for the occupied building space in kilograms of refrigerant per square foot. This leakage rate is used to estimate the refrigerant consumption in the office space. This value is calculated if you enter the Refrigerant Leakage Rate (kg/m2) value.

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the emissions factor record can be locked from dataset updates.
-   **Default value**: `false`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [OtherEmssnFctrSetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [OtherEmssnFctrSetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [OtherEmssnFctrSetShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

