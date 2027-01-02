---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 865694ffdd263b293fc15e392ff6d280aa8bcb30d2ae7605544cf2e57aebee46
title: ActionableEventType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-actionableeventtype.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-actionableeventtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62e86a48294f51608071a6fa1f4221a74396c6530bd9274321173d4124c632c2
products:
  - Automotive
---

# ActionableEventType

Represents the type of an external or internal event that's processed by the Actionable Event Orchestration framework to trigger different types of actions. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### `ApiName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort
-   **Description**: The API name of an actionable event type.

### `DefinitionId`

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of the actionable event type's definition. This field is a relationship field.
-   **Relationship Name**: Definition
-   **Refers To**: ActionableEventTypeDef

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
-   **Description**: The name of an event type that represents a specific external or internal actionable event type.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner ID of an event type that represents a specific external or internal actionable event type. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ActionableEventTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ActionableEventTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ActionableEventTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [ActionableEventTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [ActionableEventTypeShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

