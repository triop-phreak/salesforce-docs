---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d425e27adcd67de913df54955fc9a0167a5f23d12d215aa919faca0fe702ace4
title: EducCharacteristicAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-educcharacteristicassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educcharacteristicassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33de891f5455db3c25ce57da014ed347be15f631dc19763f4bb95c9748483398
products:
  - Education
---

# EducCharacteristicAssignment

Represents the assignment of an educational characteristic to a student. Assignments are active for an academic interval such as an academic year or semester. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account that's associated with the educational characteristic assignment.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ActiveFrom

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the educational characteristic assignment becomes active.

### ActiveTo

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the educational characteristic assignment becomes inactive.

### AppliesToId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The academic interval that's associated with the educational characteristic assignment.

    This field is a polymorphic relationship field.

-   **Relationship Name**: AppliesTo
-   **Refers To**: AcademicSession, AcademicTerm, AcademicYear

### Comments

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The comments that are associated with the educational characteristic assignment.

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The contact who is associated with the educational characteristic assignment.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency related to the educational characteristic assignment.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### EducationalCharacteristicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The educational characteristic that's associated with the educational characteristic assignment.

    This field is a relationship field.

-   **Relationship Name**: EducationalCharacteristic
-   **Refers To**: EducationalCharacteristic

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
-   **Description**: The name of the educational characteristic assignment.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who is the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EducCharacteristicAssignmentChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [EducCharacteristicAssignmentFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [EducCharacteristicAssignmentHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [EducCharacteristicAssignmentShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

