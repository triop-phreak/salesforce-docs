---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba89e43c63251fc53bf3cd7b6ce509e7ae4da80c9f494d390d2a019fcdb5a667
title: ViolationTypeAssessmentInd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-violationtypeassessmentind.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-violationtypeassessmentind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca713f6cdb63f068cdc8785fc2386cd7b617ca7979e843b0db0da17901ab363e
products:
  - Public Sector
---

# ViolationTypeAssessmentInd

Represents violation types associated with assessment indicator definitions. This object is available in API version 49.0 and later.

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
-   **Description**: Name of the violation type assessment indicator.

### ViolationTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the violation type.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ViolationTypeAssessmentIndFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object. This object is available in API version 51.0 and later.

- [ViolationTypeAssessmentIndHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object. This object is available in API version 51.0 and later.

