---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a876c9947affd987cf2037b3c102f2b307c89a25744e19215ca5eff2d9e7be0
title: BusinessLicenseCodeSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-businesslicensecodeset.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-businesslicensecodeset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84ca668a3db7226fccefdb18f29c1acc337963df74bb16007cefd32be9bb605f
products:
  - Public Sector
---

# BusinessLicenseCodeSet

Represents a junction between a business license and a code set. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessLicenseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The business license associated with the business license code set.

    This field is a relationship field.

-   **Relationship Name**: BusinessLicense
-   **Relationship Type**: Master-detail
-   **Refers To**: BusinessLicense (the master object)

### CodeSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The code set associated with the business license code set.

    This field is a relationship field.

-   **Relationship Name**: CodeSet
-   **Refers To**: CodeSet

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the business license code set.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BusinessLicenseCodeSetFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BusinessLicenseCodeSetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

