---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9f8bb21f7a03dde79d674e36660b518ff5799637b03db708a86502afaf1346f
title: OthrLifecyclEmssnFctrSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-othrlifecyclemssnfctrset.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-othrlifecyclemssnfctrset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 554c25bc0e21351f8c37edc35e2e19474b77453f83eb4b3cd802a8cf008dfba5
products:
  - Net Zero
---

# OthrLifecyclEmssnFctrSet

Represents a collection of emissions factors used to calculate emissions that occur throughout the fuel lifecycle, from extraction to end-of-life. These fuels are used in stationary and vehicle assets other than electricity. This object is available in API version 66.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### Ch4GlblWarmingPot

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The value that's used to convert the CH4 emissions into their equivalent CO2 emissions.

### EmissionFactorDataSource

-   **Type**: textarea
-   **Properties**: Nillable
-   **Description**: The source of the emissions factor reference data.

### EmissionFactorUpdateYear

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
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
-   **Properties**: Filter, Group, Nillable, Sort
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
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The value that's used to convert the N2O emissions into their equivalent CO2 emissions.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReferenceDataLoadLogId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The reference data load log record related to the emissions factor. This field is a relationship field.
-   **Relationship Name**: ReferenceDataLoadLog
-   **Refers To**: ReferenceDataLoadLog

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the emissions factor record can be locked from dataset updates.
-   **Default value**: `false`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OthrLifecyclEmssnFctrSetChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.



- [OthrLifecyclEmssnFctrSetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [OthrLifecyclEmssnFctrSetShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

