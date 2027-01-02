---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d04a5b1b284f928457310cc7e2a85cea327340aa8951633b9d9b65354cac8fb7
title: AssessmentIndValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/retail-api/sforce-api-objects-assessmentindvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-assessmentindvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef2934d6c6f2eac41d21d3365a1fd68818a4745bd6de25ccd277adc4b39365aa
products:
  - Public Sector
---

# AssessmentIndValue

Stores the list of target or captured values which are defined as part of assessment indicator definition for a single and multi select question.  This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentIndDefinedValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Id of the associated assessment indicator definition value.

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
-   **Description**: Name of the assessment indicator definition value record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this record.

### SourceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated assessment indicator definition.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[AssessmentIndValueFeed](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_feed.htm)**: Feed is available for the object.

