---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3135ae7fab6a1b38cc80859adbe5c2660dc63f25fdec057e83b29d04d9cb9bbe
title: AirTravelEmssnFctr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-airtravelemssnfctr.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-airtravelemssnfctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b780342df04e0046307f3cfbcac23b7f3b576c30666b6cfa6bcfd62adbb147bf
products:
  - Net Zero
---

# AirTravelEmssnFctr

Represents the emissions factors for scope 3 commercial air travel. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Ch4PsgrKmLongHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions per passenger-kilometer in CO2e from long-haul flights.

### Ch4PsgrKmMediumHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions per passenger-kilometer in CO2e from medium-haul flights.

### Ch4PsgrKmShortHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions per passenger-kilometer in CO2e from short-haul flights.

### Ch4PsgrMileLongHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions per passenger-mile in CO2e from long-haul flights.

### Ch4PsgrMileMediumHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions per passenger-mile in CO2e from medium-haul flights.

### Ch4PsgrMileShortHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CH4 emissions per passenger-mile in CO2e from short-haul flights.

### Co2PsgrKmLongHaulInKg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions per passenger-kilometer from long-haul flights.

### Co2PsgrKmMediumHaulInKg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions per passenger-kilometer from medium-haul flights.

### Co2PsgrKmShortHaulInKg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions per passenger-kilometer from short-haul flights.

### Co2PsgrMileLongHaulInKg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions per passenger-mile from long-haul flights.

### Co2PsgrMileMediumHaulInKg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions per passenger-mile from medium-haul flights.

### Co2PsgrMileShortHaulInKg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The CO2 emissions per passenger-mile from short-haul flights.

### DistanceUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the distance.
-   **Default value**: `Kilometers`
-   **Possible values**:

    -   `Kilometers`
    -   `Miles`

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

### LongHaulMinimumDistance

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum distance for a long-haul flight that’s adjusted according to the short-haul or medium-haul distances.

### MediumHaulMaximumDistance

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum distance of a medium-haul flight.

### N2oPsgrKmLongHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions per passenger-kilometer in CO2e from long-haul flights.

### N2oPsgrKmMediumHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions per passenger-kilometer in CO2e from medium-haul flights.

### N2oPsgrKmShortHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions per passenger-kilometer in CO2e from short-haul flights.

### N2oPsgrMileLongHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions per passenger-mile in CO2e from long-haul flights.

### N2oPsgrMileMediumHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions per passenger-mile in CO2e from medium-haul flights.

### N2oPsgrMileShortHaulInKgCo2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The N2O emissions per passenger-mile in CO2e from short-haul flights.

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

### ShortHaulMaximumDistance

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum distance of a short-haul flight.

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the emissions factor record can be locked from dataset updates.
-   **Default value**: `false`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [AirTravelEmssnFctrFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AirTravelEmssnFctrHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [AirTravelEmssnFctrShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

