---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e5a60be33ddfafc07f2c60e6b7489471ca67234727797897a92c59ad5667b2d
title: AcademicOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academicorder.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f6622fcd130bb87f5a1f68733e4f46142d1a9cb7e7f4d3d38821ef932a70f80
products:
  - Education
---

# AcademicOrder

Represents a junction between an academic interval, such as an academic term, and an order. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicIntervalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The academic interval that's associated with the order.

    This field is a polymorphic relationship field.

-   **Relationship Name**: AcademicInterval
-   **Refers To**: AcademicSession, AcademicTerm, AcademicYear

### ContactId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The contact that's associated with the Academic Order.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the academic order.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the academic order.

### OrderDetailsIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The execution identifier that's associated with the academic order.

### OrderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The order that's associated with the academic order.

    This field is a relationship field.

-   **Relationship Name**: Order
-   **Relationship Type**: Master-detail
-   **Refers To**: Order (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AcademicOrderFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AcademicOrderHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

