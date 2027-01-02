---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae48e7e040ce8e6f67ec203cbd64f06bb5df450c45942978ba079c2a68b74637
title: CourseOfferingRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-courseofferingrelationship.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofferingrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f66cd0b4556eb6cc485203423cf38ff6306127682b075e1eb7b4fd200c584497
products:
  - Education
---

# CourseOfferingRelationship

Represents a junction between a course offering and a related course offering. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CourseOfferingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent course offering related to the course offering relationship. This field is a relationship field.
-   **Relationship Name**: CourseOffering
-   **Relationship Type**: Master-detail
-   **Refers To**: CourseOffering (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LinkedCourseOfferingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The linked course offering related to the course offering relationship.

    This field is a relationship field.

-   **Relationship Name**: LinkedCourseOffering
-   **Refers To**: CourseOffering

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name for the work type group role.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CourseOfferingRelationshipFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CourseOfferingRelationshipHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

