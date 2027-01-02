---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5cec72370bd30580ad70144d33d7111448ab9a5fa805003b6a21909632afbdd
title: AppraisalItemProviderVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/automotive-cloud/sforce-api-objects-appraisalitemproviderval.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-appraisalitemproviderval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9ff9cc3d6d2980776ba5057f2854a9dad0361e2c8c7741dc316813a2a2503ca
products:
  - Financial Services
---

# AppraisalItemProviderVal

Represents a valuation of the item that is appraised. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AppraisalItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The appraisal item that's associated with the appraisal source valuation. This field is a relationship field.
-   **Relationship Name**: AppraisalItem
-   **Relationship Type**: Master-detail
-   **Refers To**: AppraisalItem (the master object)

### `AverageConditionValue`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of the item if it's average condition.

### `CleanConditionValue`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of the item if it's in clean condition.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The autopopulated name of Appraisal Item Provider Valuation record.

### `ProviderName`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the provider that gives the valuation of the item.

### `RoughConditionValue`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of the item if it's in rough condition.

### `ValuationDateTime`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when the source gives the valuation of the item.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AppraisalItemProviderValChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.

