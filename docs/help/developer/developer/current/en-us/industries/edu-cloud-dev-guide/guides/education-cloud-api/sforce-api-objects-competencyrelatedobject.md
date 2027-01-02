---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4895556fd13d4788e2be287acff169f3f723a0a04a8e244996245c6d76118b5
title: CompetencyRelatedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-competencyrelatedobject.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-competencyrelatedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c37ebdf81f5af451b7e3a8fa984dfcbd89b5e163a68321436da4a95ea0a11d7
products:
  - Education
---

# CompetencyRelatedObject

Represents a junction between competency and another object. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompetencyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The competency related to the object.

    This field is a relationship field.

-   **Relationship Name**: Competency
-   **Relationship Type**: Master-detail
-   **Refers To**: Competency (the master object)

### CompetencyType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of the competency.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency related to the competency related object.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the competency related object record.

### RelatedToId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The object related to the competency.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RelatedTo
-   **Refers To**: InvolvementGroup, LearningCourse, Program

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CompetencyRelatedObjectHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

