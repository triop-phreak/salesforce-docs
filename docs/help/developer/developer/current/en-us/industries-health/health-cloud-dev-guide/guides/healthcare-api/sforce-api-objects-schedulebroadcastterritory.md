---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77d079dc6beeedb26476a107d8107794d01bae4db86fa9439e7f6e026ec52892
title: ScheduleBroadcastTerritory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-schedulebroadcastterritory.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-schedulebroadcastterritory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64514233e90e7ff53e77ba1b1d6e2acc50e4749debb773114ffded7588643e26
products:
  - Health
---

# ScheduleBroadcastTerritory

Represent service territories to which a schedule broadcast is sent. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### ScheduleBroadcastId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent schedule broadcast associated with the schedule broadcast territory.

    This field is a relationship field.

-   **Relationship Name**: ScheduleBroadcast
-   **Relationship Type**: Master-Detail
-   **Refers To**: ScheduleBroadcast

### ServiceTerritoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The service territory associated with the schedule broadcast.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ServiceTerritory
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceTerritory

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ScheduleBroadcastTerritoryChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ScheduleBroadcastTerritoryFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ScheduleBroadcastTerritoryHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

