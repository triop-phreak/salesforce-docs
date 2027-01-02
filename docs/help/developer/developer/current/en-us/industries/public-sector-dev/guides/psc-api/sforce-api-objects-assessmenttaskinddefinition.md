---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3714cb30361074762daf0448cefeaf968b37135bec9de44e5aaaa4e47fb8559a
title: AssessmentTaskIndDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-assessmenttaskinddefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-assessmenttaskinddefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae8b94e28c7e6fc564794c8a771566f1773184202cd99cd41e3629e76434f8fe
products:
  - Public Sector
---

# AssessmentTaskIndDefinition

Associate an assessment indicator definition with an assessment task definition.This object is available in API version 48.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AssessmentIndDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The assessment indicator definition that is associated with the assessment task.

### AssessmentTaskDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The assessment task that is associated with the assessment indicator definition.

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
-   **Description**: Unique identification of the assessment task indicator definition.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [AssessmentTaskIndDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

