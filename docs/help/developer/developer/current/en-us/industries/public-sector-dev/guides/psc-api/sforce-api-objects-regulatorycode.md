---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 431b11b965ae53669c6ce362e108b0d61d40ce112626f19a6397ecc093001e56
title: RegulatoryCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-regulatorycode.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-regulatorycode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3555e10d0fc37b6c2df86ecf3776235714149dda70f981412c4f8ecf435aa90
products:
  - Public Sector
---

# RegulatoryCode

Represents the regulation code enforced by the regulatory body. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`, `search()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the regulatory code.

### EffectiveFrom

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Date from which the code is effective.

### EffectiveTo

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date till which the code is effective.

### ExternalUrl

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The URL of an external reference for the regulatory code.

    Available in API version 61.0 and later.


### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the code is active.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the code.

### ParentCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the parent code.

### RegulatoryAuthorityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the authority that governs the code.

### Subject

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Subject of the code.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of the code.
-   **Possible values**:

    -   `Chapter`
    -   `Section`
    -   `Title`

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [RegulatoryCodeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 58.0)

    - : Change events are available for the object.

- [RegulatoryCodeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

- [RegulatoryCodeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

