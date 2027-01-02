---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5513c652628d3ecffe7b26010191b68cfe9fa66313c4e5db013306eddbee8a09
title: FeeScheduleDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-feescheduledefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-feescheduledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0664c5b4349ed1d91d677320a585ef6f20fe4c05e34e248be921686a7f1f81bb
products:
  - Health
---

# FeeScheduleDefinition

Stores fee schedule information for contracts of Standard Care Fee Agreement types. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Fee Schedule Definition.

### EffectiveEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The end date until when the Fee Schedule Definition is effective.

### EffectiveStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The start date from when the Fee Schedule Definition is effective.

### FeeScheduleDefinitionKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A unique key assigned to the Fee Schedule Definition record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Fee Schedule Definition.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The unique ID of the owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FeeScheduleDefinitionFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [FeeScheduleDefinitionHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [FeeScheduleDefinitionShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

- [FeeScheduleDefinitionChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

