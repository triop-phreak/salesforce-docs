---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2cca07e93ec58e50d8e2c3310b0b71e667feb88ef04ec6044d5cd187b6bca69
title: PersonEducation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-personeducation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-personeducation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc5a60711d41f987a46d4dca6ad81a330f416607d55c62991f2fc7753a13f1f8
products:
  - Financial Services
---

# PersonEducation

Represents information about professional education for a person in a party role. 

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### CompletionDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Education's completion date.

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the person who earned the degree and is listed as a contact.

### EducationLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Level of education achieved. Example values:

    -   Undergraduate degree
    -   Medical school
    -   Internship
    -   Residency
    -   Fellowship

### GraduationDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Graduation date from institution.

### Identifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID issued to the recipient by the educational institution.

### IdentifierIssuer

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Educational institution's name.

### IndividualId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the person who earned the degree and is listed as an individual.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the degree earned.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Education's start date.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Current status of education. Valid values:

    -   Inactive
    -   Revoked
    -   Draft
    -   Verified
-   **Default value**: `Inactive`

### UserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the person who earned the degree and is listed as a user.

### VerificationStatus

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Current educational status. Valid values:

    -   Authorized
    -   None
-   **Default value**: `None`

### VerifiedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Education was validated on this date.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [PersonEducationFeed](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [PersonEducationHistory](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [PersonEducationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [PersonEducationShare](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

