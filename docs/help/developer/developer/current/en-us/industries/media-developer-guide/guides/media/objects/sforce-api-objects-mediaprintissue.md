---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 829b7716f7d1c9a0ad63ac658f28ef309694d0f99a329cdbe2c409ae6d67e908
title: MediaPrintIssue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-mediaprintissue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-mediaprintissue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a1e72e78d235ac4ceed9902ce93257f9e897e68f9b726d582c9d8d7d5ea85c9
products:
  - Media
---

# MediaPrintIssue

Represents the details of a print media issue with details such as issue name, date, advertising deadline about the publication. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdvertisingDeadline

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Represents the date by which the user can request Ad products in the media plan for the selected issue.

### IssueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the date of the issue made publicly available.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaChannelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the media channel associated with the media print issue. This field is a relationship field.
-   **Relationship Name**: MediaChannel
-   **Relationship Type**: Lookup
-   **Refers To**: MediaChannel

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Represents the name of the issue for the publication made publicly available based on the publication frequency.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MediaPrintIssueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [MediaPrintIssueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [MediaPrintIssueShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

