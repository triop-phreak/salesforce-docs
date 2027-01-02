---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f01c7d3899ea918597e8e326ba03a3e04fa25f5ee0997659940322e6fa3a1099
title: ActionableEventSubtype
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-actionableeventsubtype.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-actionableeventsubtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1de92479839c2672b132ce60dd3af870db242a9fc5afd11305d71cb681c83573
products:
  - Automotive
---

# ActionableEventSubtype

Represents the subtype of an external or internal event that's processed by the Actionable Event Orchestration framework to trigger different types of actions. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `ActionableEventTypeId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent event type related to an actionable event subtype. This field is a relationship field.
-   **Relationship Name**: ActionableEventType
-   **Relationship Type**: Master-detail
-   **Refers To**: ActionableEventType (the master object)

### `ApiName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The API name of an actionable event sub type.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the associated location was last modified.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the associated location was last viewed.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of an event subtype that represents a specific external or internal actionable event.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ActionableEventSubtypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ActionableEventSubtypeFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ActionableEventSubtypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

