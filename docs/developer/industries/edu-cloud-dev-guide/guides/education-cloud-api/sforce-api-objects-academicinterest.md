---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a97392624a8a381b9090caf3de1d144b132fedd3b7f92da3764ac4289d93f53a
title: AcademicInterest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academicinterest.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicinterest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 084619a875a3d667476a2c318dca67fceb7f26136adb34ecdd18a22f0faac147
products:
  - Education
---

# AcademicInterest

Represents a person's academic interest. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Academic Term associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: AcademicTerm
-   **Refers To**: AcademicTerm

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Account associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Contact associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### ContactRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Contact Request associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: ContactRequest
-   **Refers To**: ContactRequest

### EducationalInfoRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Educational Info Request associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: EducationalInfoRequest
-   **Refers To**: EducationalInfoRequest

### IndividualApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Individual Application associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: IndividualApplication
-   **Refers To**: IndividualApplication

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LeadId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The lead for the person who expressed the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: Lead
-   **Refers To**: Lead

### LearningProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning Program associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: LearningProgram
-   **Refers To**: LearningProgram

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated string or number assigned to the Academic Interest.

### OpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Opportunity associated with the Academic Interest.

    This field is a relationship field.

-   **Relationship Name**: Opportunity
-   **Refers To**: Opportunity

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReceivedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the interest from the person was received.

### Source

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the source from where the Academic Interest was sent.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the Academic Interest.

### Subscription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The subscription that the person is requesting.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AcademicInterestHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AcademicInterestOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [AcademicInterestShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

