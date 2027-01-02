---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ace3200140582c047a0ff0cd8287dd5c535a7d769c984a4e85dcfc9e184be63
title: AdServerAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adserveraccount.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adserveraccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22f2169e723458e8222271060a3bc4a52498e5309e73ba17a0d7bd20398edc4a
products:
  - Media
---

# AdServerAccount

Represents a junction between an account and an ad server. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdServerAdvertiserIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique identifier of the advertiser of the external ad server.

### AdServerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ad server associated with the ad server account. This is a relationship field.
-   **Relationship Name**: AdServerId__r
-   **Relationship Type**: Lookup
-   **Refers To**: AdServer

### AdvertiserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the advertiser's or agency's account associated with the ad server account. This is a relationship field.
-   **Relationship Name**: AdvertiserId__r
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Ad server account.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Specifies the type of account associated with the ad server account.
-   **Possible values**:

    -   `Advertiser`
    -   `Agency`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdServerAccountFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdServerAccountHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

