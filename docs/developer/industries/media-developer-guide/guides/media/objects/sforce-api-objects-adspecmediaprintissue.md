---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09e08cab800dfdcfe568e463bab6949684cc4a622a75adabe1306a18bdf42ba0
title: AdSpecMediaPrintIssue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adspecmediaprintissue.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adspecmediaprintissue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7ae535494294a944a6482e4ae17704bacdecca0d44705290ad50f197b7ba130
products:
  - Media
---

# AdSpecMediaPrintIssue

Represents a junction between an ad space specification and a media print issue. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdSpaceSpecificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad space specification associated with the ad spec media print issue. This field is a relationship field.
-   **Relationship Name**: AdSpaceSpecification
-   **Relationship Type**: Lookup
-   **Refers To**: AdSpaceSpecification

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MediaPrintIssueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the media print issue associated with the ad spec media print issue. This field is a relationship field.
-   **Relationship Name**: MediaPrintIssue
-   **Relationship Type**: Lookup
-   **Refers To**: MediaPrintIssue

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the ad spec media print issue.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdSpecMediaPrintIssueFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdSpecMediaPrintIssueHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

