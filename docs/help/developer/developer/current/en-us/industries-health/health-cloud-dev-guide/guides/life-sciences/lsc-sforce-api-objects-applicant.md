---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a0f644aa8604273acce314a3441fff8e20641c7a4fd2598a8b5b64a01520bda
title: Applicant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/lsc-sforce-api-objects-applicant.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-applicant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6f2db4bfefc623cd6223e96d88c2b0c4f2770f468aa8cf21c4e9f805cd18268
products:
  - Life Sciences
---

# Applicant

Specify the care program enrollee represented as an applicant. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account ID associated with the applicant.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ApplicationFormId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The application that's submitted for a product request.

    This field is a relationship field.

-   **Relationship Name**: ApplicationForm
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationForm

### BirthDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date of birth of the applicant.

### CareProgramEnrolleeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: This field is a relationship field.

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The related contact ID associated with the account.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### Email

-   **Type**: email
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The email address of the applicant.

### FirstName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first name of the applicant.

### LastName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The last name of the applicant.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### MiddleName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The middle name of the applicant.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: A unique number that represents the applicant.

### PartyProfileId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The party profile requesting a product with the application form.

    This field is a relationship field.

-   **Relationship Name**: PartyProfile
-   **Relationship Type**: Lookup
-   **Refers To**: PartyProfile

### Phone

-   **Type**: phone
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The applicant's phone number.

### Suffix

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The suffix of the applicant.

### UniqueReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The customer reference number of the applicant.

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API version as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicantChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/healthcare-api/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ApplicantFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/healthcare-api/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ApplicantHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/healthcare-api/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ApplicantOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/healthcare-api/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ApplicantShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/healthcare-api/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

