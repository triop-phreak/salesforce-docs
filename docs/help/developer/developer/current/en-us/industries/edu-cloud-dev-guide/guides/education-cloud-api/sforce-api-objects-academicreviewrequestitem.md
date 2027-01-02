---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 065264ef11cf02610d0f6d6ec9a8114f8232076d97700debed968aff79bd5ad1
title: AcademicReviewRequestItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academicreviewrequestitem.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicreviewrequestitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b7a77f4e2d6f9a4dfdee1799f2f7b225e21287a8f948f0a1b4bdfee52bc8006
products:
  - Education
---

# AcademicReviewRequestItem

Represents a junction between academic review request and the related items. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicReviewRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The academic review request record that's associated with the academic review request item. This field is a relationship field.
-   **Relationship Name**: AcademicReviewRequest
-   **Relationship Type**: Master-detail
-   **Refers To**: AcademicReviewRequest (the master object)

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
-   **Description**: The name of the record.

### RelatedItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The record for which the approval request was raised.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RelatedItem
-   **Refers To**: Case, CourseCreditTransferAppln

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.





- [AcademicReviewRequestItemHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.





