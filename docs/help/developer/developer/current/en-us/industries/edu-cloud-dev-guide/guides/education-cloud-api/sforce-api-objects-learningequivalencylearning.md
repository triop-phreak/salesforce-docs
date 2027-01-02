---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69ceb530ab648fbbb72a87fab001c94bb0aa5209fe6406bca336e32ee575a2ad
title: LearningEquivalencyLearning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningequivalencylearning.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningequivalencylearning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59b5551fef58f7c8f8ce04c022a60190e3008b211d49a67946b6d08b23150b7d
products:
  - Education
---

# LearningEquivalencyLearning

Represents a junction between a learning equivalency and a learning. Use this object to filter learning equivalencies by learning. This object is available in API version 66.0 and later.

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
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### LearningEquivalencyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The learning equivalency associated with the record.

    This field is a relationship field.

-   **Relationship Name**: LearningEquivalency
-   **Relationship Type**: Master-detail
-   **Refers To**: LearningEquivalency (the master object)

### LearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The learning associated with the record.

    This field is a relationship field.

-   **Relationship Name**: Learning
-   **Refers To**: Learning

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Learning Equivalency Learning.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.





- [LearningEquivalencyLearningHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.





