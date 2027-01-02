---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0dbb706ddb857d5a28c133f72c6bb115ae4ef0c20b092d3f8cb36716b33e77f
title: AssessmentIndicatorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-assessmentindicatordefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-assessmentindicatordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e603a7163b497ca33a976ed9973193313dcdb6f27c6b5b2271cb3aa131482ed4
products:
  - Public Sector
---

# AssessmentIndicatorDefinition

Define parameters that act as markers of compliance for inspections. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### DataType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Type of data the assessment Indicator definition can hold.
-   **Possible values**:

    -   `Boolean`
    -   `DateTime`
    -   `Decimal`
    -   `Number`
    -   `Percentage`
    -   `String`
    -   `Picklist`
    -   `Multi-Select Picklist`

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Description of the assessment indicator definition.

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
-   **Description**: The name of the assessment indicator definition that indicates the parameter to audit.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the assessment Indicator definition record owner.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [AssessmentIndicatorDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [AssessmentIndicatorDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

- [AssessmentIndicatorDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

