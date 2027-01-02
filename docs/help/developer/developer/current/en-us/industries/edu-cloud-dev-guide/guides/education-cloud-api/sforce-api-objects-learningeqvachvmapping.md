---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1914122d19d4327e770cc216c299eebf56df811a155e2a07fdf877f38ee11721
title: LearningEqvAchvMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningeqvachvmapping.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningeqvachvmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d986bd5d54b7803a01f93ade7e6202cc4c669fe966f7853f91591f9cfed90da
products:
  - Education
---

# LearningEqvAchvMapping

Represents the mapping between a learning equivalency, internal achievement group, and external achievement group. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningEquivalencyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent Learning Equivalency related to the Learning Equivalency Achievement Mapping.

    This field is a relationship field.

-   **Relationship Name**: LearningEquivalency
-   **Relationship Type**: Master-detail
-   **Refers To**: LearningEquivalency (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Learning Equivalency Achievement Mapping.

### SourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The source Learning Achievement related to the Learning Equivalency Achievement Mapping.

    This field is a relationship field.

-   **Relationship Name**: Source
-   **Refers To**: LearningAchievement

### TargetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The target Learning Achievement related to the Learning Equivalency Achievement Mapping.

    This field is a relationship field.

-   **Relationship Name**: Target
-   **Refers To**: LearningAchievement

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningEqvAchvMappingHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

