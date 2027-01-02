---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3156d6f36c90700a928ba06f63ecb19ae4c9f1de234b5cfa1326325e22d9bd2d
title: VisitedParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-visitedparty.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-visitedparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57b9292c7e4976c7894844bad77f3baa1ecbd8e9cffac772b16b344a97dbc79a
products:
  - Public Sector
---

# VisitedParty

Represents the contact person at the account that’s being visited. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. Lookup to the person assigned as the contact at an account. This field references the `Contact` object.

### IsPrimaryContact

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person is the primary visited party.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The name of the visited party.

### VisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Lookup to the `Visit` record this person is associated with.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [VisitedPartyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

- [VisitedPartyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

