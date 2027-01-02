---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92c81bc4bc176f707b4ca5c89a1deca5e55f1e6f89968fb9a6e237ef73438865
title: ContentLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-contentlink.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-contentlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd74e2f95f86267981618bfde70a6f5a1d6104f411552babdc3ba1215b2473e0
products:
  - Net Zero
---

# ContentLink

Represents a reference object with information about its content source. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContentSourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The content source associated with the content. The content source could be a Salesforce record or an Omnistudio Data Mapper. This field is a relationship field.
-   **Relationship Name**: ContentSource
-   **Refers To**: ContentSource

### ContentSourceType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the type of content source.
-   **Possible values**:

    -   `OmnistudioDataMapper`—Omnistudio Data Mapper
    -   `SingleRecord`—Single Record

### LastCntntUpdateDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time of the last content update.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The value that identifies this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reference object that's associated with the content source. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceObject
-   **Refers To**: ContentDocument, Disclosure, DocumentClause, InfoLibraryExternalDocument

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the association between the reference object and content source.
-   **Possible values**:

    -   `Active`
    -   `InActive`—Inactive
    -   `Paused`

### UpdatedContent

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information about the last content update.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ContentLinkFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ContentLinkHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ContentLinkShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

