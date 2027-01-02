---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f817dfb3da6e33494d37ac59f547c9d578178402e74c5221d14b45c5dc4cc323
title: WorkTypeStepLdTimeOvride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-worktypestepldtimeovride.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-worktypestepldtimeovride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8da04064d41d14f889a0a2f6a47a4361dbdaae8d9a24b66c7854e743edf0e4d1
products:
  - Life Sciences
---

# WorkTypeStepLdTimeOvride

Represents the lead time that's used to override the default lead time required for the work procedure, work type, or work type step that's performed at a service territory in a country. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CountryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country for which priority is being defined.

    This field is a relationship field.

-   **Relationship Name**: Country
-   **Relationship Type**: Lookup
-   **Refers To**: GeoCountry

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### LeadTime

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The time taken, in hours or days, for the combination of work procedure, work type, work type step, country, and service territory.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the work type step lead time override record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the work type step lead time override record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Priority

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The priority of the conditions for a lead time.

### ServiceTerritoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service territory for which priority is being defined.

    This field is a relationship field.

-   **Relationship Name**: ServiceTerritory
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceTerritory

### WorkProcedureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work procedure for which priority is being defined.

    This field is a relationship field.

-   **Relationship Name**: WorkProcedure
-   **Relationship Type**: Lookup
-   **Refers To**: WorkProcedure

### WorkTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work type for which priority is being defined.

    This field is a relationship field.

-   **Relationship Name**: WorkType
-   **Relationship Type**: Lookup
-   **Refers To**: WorkType

### WorkTypeStepId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The work type step for which priority is being defined.

    This field is a relationship field.

-   **Relationship Name**: WorkTypeStep
-   **Relationship Type**: Lookup
-   **Refers To**: WorkTypeStep

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [WorkTypeStepLdTimeOvrideChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [WorkTypeStepLdTimeOvrideFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [WorkTypeStepLdTimeOvrideHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [WorkTypeStepLdTimeOvrideOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [WorkTypeStepLdTimeOvrideShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

