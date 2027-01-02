---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84a01fda7ad0821427c4f7b25ac009d176faa4b49d7469203fa8b8c3e2780761
title: AssessmentTaskIndDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-assessmenttaskinddefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-assessmenttaskinddefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6abd589a62e7cca961a4a1e962bb400ab2b563e9cba2021a082a815e9ef5936f
products:
  - Consumer Goods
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

### DisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Sequence of the assessment task definitions.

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

-   **[AssessmentTaskIndDefinitionHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

-   **[AssessmentTaskIndDefinitionFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed is available for the object.

