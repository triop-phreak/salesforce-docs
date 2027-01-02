---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dd5104748e6a308e12cd42acd395f198aa957ad845df1e7ade61f0f41ea3143
title: AssessmentIndDefinedValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/retail-api/sforce-api-objects-assessmentinddefinedvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-assessmentinddefinedvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da4c185ab2efcd96ae3018446985dc76667dcac9a61d64ecc493f41cb07ac1ff
products:
  - Public Sector
---

# AssessmentIndDefinedValue

Stores the list of acceptable values which are defined as part of assessment indicator definition for a single and multi select question.  This object is available in API version 49.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentIndicatorDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the associated assessment indicator definition.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the record.

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The sequence in which the assessment indicator value is displayed in the UI.

### Value

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Values for the assessment indicator definition.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[AssessmentIndValueFeed](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_feed.htm)**: Feed is available for the object.

