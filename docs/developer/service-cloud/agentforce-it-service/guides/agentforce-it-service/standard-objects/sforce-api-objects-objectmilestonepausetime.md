---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9988b9cfb683defaa691213cbd89b5fdfe35d43b6c5ad3114300a20e71509399
title: ObjectMilestonePauseTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-objectmilestonepausetime.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-objectmilestonepausetime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5faf5a04bf38be2108b2518ca8b114dc7d430a07a6a109aa2e8b85e8fb7529f0
products:
  - Agentforce IT Service
---

# ObjectMilestonePauseTime

Represents the details related to the duration, start and end times of when users pause and resume milestones for a specific object. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EntityMilestoneId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The entity milestone that is paused by a user. This field is a relationship field.
-   **Relationship Name**: EntityMilestone
-   **Relationship Type**: Master-detail
-   **Refers To**: EntityMilestone (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### PauseDurationInSecs

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The duration for which an entity milestone is paused calculated in minutes.

### PauseEndTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time at which a user unpauses an entity milestone.

### PauseStartTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The time at which a user pauses an entity milestone.

