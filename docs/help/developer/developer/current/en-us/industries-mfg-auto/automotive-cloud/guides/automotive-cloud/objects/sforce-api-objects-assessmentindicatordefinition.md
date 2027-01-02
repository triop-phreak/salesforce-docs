---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0668e7a4cd8c3e856e4972bc9f6d6e983fbb49853ee52e5dd131578bbba7ee1c
title: AssessmentIndicatorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-assessmentindicatordefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assessmentindicatordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d678740c614eff8a10bd3653d7e7eea632ce80a7505e7a35df0e7d4e0f95e83
products:
  - Automotive
---

# AssessmentIndicatorDefinition

Define parameters or metrics that act as markers of compliance for partner visit tasks. This object is available in Automotive Cloud in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `DataType`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Type of data the assessment indicator definition can hold. Possible values are: The default value is `Number`.

-   `Boolean`
-   `DateTime`—Date Time
-   `Decimal`
-   `Number`
-   `Percentage`
-   `String`—Text

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Description of the assessment indicator definition.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the assessment indicator definition that indicates the metric used during a task.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the assessment indicator definition record owner. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AssessmentIndicatorDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [AssessmentIndicatorDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [AssessmentIndicatorDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [AssessmentIndicatorDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

