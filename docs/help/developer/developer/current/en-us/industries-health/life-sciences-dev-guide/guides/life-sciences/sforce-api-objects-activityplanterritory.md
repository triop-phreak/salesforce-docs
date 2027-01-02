---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df067e1fe107ce092f15b8d0177a35bd6a2fbb24cb5c6e27028719c57434fcab
title: ActivityPlanTerritory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-activityplanterritory.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-activityplanterritory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d983b36062df19bdfb2442d0d8cc9500683edc863ae25996132e8db2870de3b
products:
  - Life Sciences
---

# ActivityPlanTerritory

Represents the territory details associated with an activity plan. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ActivityPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The activity plan associated with activity plan territory.

    This field is a relationship field.

-   **Relationship Name**: ActivityPlan
-   **Relationship Type**: Master-detail
-   **Refers To**: ActivityPlan (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp when the current user last viewed the record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the activity plan territory.

### TerritoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The territory associated with the activity plan.

    This field is a relationship field.

-   **Relationship Name**: Territory
-   **Refers To**: Territory2

