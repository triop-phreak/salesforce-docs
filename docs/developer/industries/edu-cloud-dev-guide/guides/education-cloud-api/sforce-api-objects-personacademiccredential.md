---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5701bd6e80d00f4f99881570a324b0a2154e80f789d35ebe5193f2e468c1f37c
title: PersonAcademicCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-personacademiccredential.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personacademiccredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11ec6776862fd609a195015ba0f6f5f3b488d350905f3b4c664b18eb95b8b173
products:
  - Education
---

# PersonAcademicCredential

Represents an Academic Credential that a person has earned. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicCredentialId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Academic Credential that's associated with the Person Academic Credential.

    This field is a relationship field.

-   **Relationship Name**: AcademicCredential
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicCredential

### AchievedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date that the Contact achieved the Academic Credential.

### CredentialName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the Academic Credential.

### CredentialType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of Academic Credential.
-   **Possible values**:

    -   `Associate Degree`. Available in API version 62.0 and later.
    -   `Bachelor’s Degree`
    -   `Badge`
    -   `Certificate`
    -   `Doctoral Degree`. Available in API version 62.0 and later.
    -   `Master’s Degree`. Available in API version 62.0 and later.
    -   `Secondary Diploma`. Available in API version 62.0 and later.

### IssuerName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The institution that grants the Academic Credential.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LearnerContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Contact person associated with the Person Academic Credential.

    This field is a relationship field.

-   **Relationship Name**: LearnerContact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Person Academic Credential.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PersonAcademicCredentialFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [PersonAcademicCredentialHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PersonAcademicCredentialShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

