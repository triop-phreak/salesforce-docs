---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc64fb7e408019919f8ce53ff4c9d3efa1dbe8b4b194015381ab5b8b9a23833a
title: AdOrderItemPrintIssue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adorderitemprintissue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adorderitemprintissue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d508fe6e711bb73637852ebb0d2c378a606991ef5b786dcdd1cd9628adc622e
products:
  - Media
---

# AdOrderItemPrintIssue

Represents the media print issue for an ad order item. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdOrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ad order line that the print issue belong to. This field is a relationship field.
-   **Relationship Name**: AdOrderItem
-   **Relationship Type**: Master-detail
-   **Refers To**: AdOrderItem (the master object)

### CreativeIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The externally generated unique identifier of the creative for the ad order line print issue.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaPrintIssueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the media print issue that the ad order line print issue belong to. This field is a relationship field.
-   **Relationship Name**: MediaPrintIssue
-   **Refers To**: MediaPrintIssue

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad order line print issue.

### TargetPrintIssueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The target print date of the ad order line print issue.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdOrderItemPrintIssueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdOrderItemPrintIssueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

