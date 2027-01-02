---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bf6fedf4c1d5d9090aac530281b941c2ceec6770eb3e8f183639d4d4273c831
title: InspectionAssessmentInd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-inspectionassessmentind.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-inspectionassessmentind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14fbb38d9f8aac208d9dd383c9d7989d68a20f7f3e9d9323ebd5552bc8908f26
products:
  - Public Sector
---

# InspectionAssessmentInd

Represents the assessment indicators recorded during an inspection. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentIndDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the assessment indicator definition.

### AssessmentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Id of the assessment task.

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
-   **Description**: Name of the inspection assessment indicator.

### Result

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Compliance result of the assessment indicator.
-   **Possible values**:

    -   Fail
    -   Issue
    -   Pass

### TextFieldResponse

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text response of the assessment indicator

### DateTimeFieldResponse

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the response for an assessment indicator is captured during an inspection visit. This field is available in API version 52.0 and later.

### DecimalFieldResponse

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The fractional value of the assessment indicator response that was captured during an inspection visit. This field is available in API version 52.0 and later.

### DisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order in which the assessment indicator definition associated with the inspection assessment indicator is displayed in the assessment task definition. This field is available in API version 52.0 and later.

### NumberFieldResponse

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The whole number value of the assessment indicator response that was captured during an inspection visit. This field is available in API version 52.0 and later.

### PercentageFieldResponse

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage value of the assessment indicator response that was captured during an inspection visit. This field is available in API version 52.0 and later.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [InspectionAssessmentIndFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [InspectionAssessmentIndHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

