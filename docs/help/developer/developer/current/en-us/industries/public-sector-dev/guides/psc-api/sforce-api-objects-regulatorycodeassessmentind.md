---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ec15f628ee319cf5c04424710e707e5023fb82539662046e87ed81fca0f9b9c
title: RegCodeAssessmentInd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-regulatorycodeassessmentind.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-regulatorycodeassessmentind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 599fd8d7109d07b53a68c925c4d4e8582fda1c21ae1854871cc1fd9f2112ca3b
products:
  - Public Sector
---

# RegCodeAssessmentInd

Represents the regulatory codes and the assessment indicator definitions associated with them. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`, `search()`

## Fields

### AssessmentIndDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the assessment indicator definition.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the regulatory code assessment indicator definition.

### RegulatoryCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the regulatory code.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [RegulatoryCodeAssessmentIndFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

- [RegulatoryCodeAssessmentIndHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

