---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e19febb8e04249682281b8ce97ce1d41e47f0ccfb22aaccf739b1a4a493237c4
title: AdvTherapyFieldOptOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-advtherapyfieldoptoverride.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-advtherapyfieldoptoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7aa8f589157c0d1a8895db0e21f7a9f5aee7f78d29267e257505afed1e05853
products:
  - Life Sciences
---

# AdvTherapyFieldOptOverride

Represents a list of fields with changed optionality, based on certain parameters. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CountryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country for which the override is applicable.

    This field is a relationship field.

-   **Relationship Name**: Country
-   **Relationship Type**: Lookup
-   **Refers To**: GeoCountry

### FieldList

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The list of fields with optionality that's overruled based on the priority of the conditions.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the field optionality override record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the field optionality override record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Priority

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The priority of each condition.

### ServiceTerritoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service territory condition for which the override is applicable.

    This field is a relationship field.

-   **Relationship Name**: ServiceTerritory
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceTerritory

### TaskName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The task condition for which the override is applicable.

### WorkProcedureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work procedure condition for which the override is applicable.

    This field is a relationship field.

-   **Relationship Name**: WorkProcedure
-   **Relationship Type**: Lookup
-   **Refers To**: WorkProcedure

### WorkTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work type condition for which the override is applicable.

    This field is a relationship field.

-   **Relationship Name**: WorkType
-   **Relationship Type**: Lookup
-   **Refers To**: WorkType

### WorkTypeStepId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work type step condition for which the override is applicable.

    This field is a relationship field.

-   **Relationship Name**: WorkTypeStep
-   **Relationship Type**: Lookup
-   **Refers To**: WorkTypeStep

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdvTherapyFieldOptOverrideChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [AdvTherapyFieldOptOverrideFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AdvTherapyFieldOptOverrideHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AdvTherapyFieldOptOverrideOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [AdvTherapyFieldOptOverrideShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

