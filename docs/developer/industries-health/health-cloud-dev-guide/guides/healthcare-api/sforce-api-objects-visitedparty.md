---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce930eef5e9e23c6ddc7564d2d7e2967d57e9ce8c12ccc0d46f16802101e30de
title: VisitedParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-visitedparty.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-visitedparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc049ec331b41a0fc8b44579f70063525b4887982bad174a152530b5e284e96
products:
  - Life Sciences
---

# VisitedParty

Represents the contact person at the account that’s being visited. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Lookup to the person assigned as the contact at an account. This field references the `Contact` object.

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
-   **Description**: The name of the visited party.

### VisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Lookup to the `Visit` record this person is associated with.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [VisitedPartyHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for the object.

- [VisitedPartyFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

