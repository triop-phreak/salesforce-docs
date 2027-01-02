---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e73e9388edc6564fb5c181fed445fcc6b65de7c6b91afb5a9da5de2fa181dc79
title: ProblemGoalDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-icm-problemgoaldefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-icm-problemgoaldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52f7d15b544dbedcb5c32e7bc4881ddf5fb1fda4cb50d7f13b569c48d4dbced3
products:
  - Health
---

# ProblemGoalDefinition

A junction object that associated a goal definition to its parent problem definition. These junction records assist in establishing the problem-goal hierarchy in care plans instantiated from the PGI library. A problem definition can have multiple goal definitions as its children, and a goal definition can have multiple problem definitions as its parents. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### GoalDefinitionId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: References the GoalDefinition record that’s associated to a parent ProblemDefinition record.

    This field is a relationship field.

-   **Relationship Name**: GoalDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: GoalDefinition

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

### OwnerId

-   **Type**: Polymorphic lookup
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the record.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**:

    -   Group
    -   User

### ProblemDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: References the ProblemDefinition record that’s associated to a child GoalDefinition record.

    This field is a relationship field.

-   **Relationship Name**: ProblemDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: ProblemDefinition

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProblemGoalDefinitionFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ProblemGoalDefinitionHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ProblemGoalDefinitionShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

