---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02e933cb8c55d830b3e6aa0eea4a0526e5567abd8a117cde1b0ea5a122d895f8
title: MediaContentTitle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-mediacontenttitle.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-mediacontenttitle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db240c8a951979eb96a5ece7def80d025915725dda361d66f4fc61accf1bb6aa
products:
  - Media
---

# MediaContentTitle

Represents the details of an event or show that's broadcast on television or radio. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AvailableLanguages

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Captures the language of the Media content.
-   **Possible values**:

    -   `English`
    -   `Hindi`
    -   `German`
    -   `French`
    -   `Spanish`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description for the Media Content Title.

### Genre

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies genre of the Media Content.
-   **Possible values**:

    -   `Documentary`
    -   `Soap Opera`
    -   `Sitcom`
    -   `Movie`
    -   `News`
    -   `Comedy`
    -   `Sci-Fi`
    -   `Thriller`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the media content title.

### NumberOfEpisodes

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Each of the separate installments into which a serialized story or radio or television program is divided.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the media content title. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MediaContentTitleFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [MediaContentTitleHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [MediaContentTitleShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

