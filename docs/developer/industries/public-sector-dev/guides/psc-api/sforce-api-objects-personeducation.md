---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb73ff40d6b4fd9a384cbad57d01a82e57c8effc627e2c38591ae71c52dd3f64
title: PersonEducation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-personeducation.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-personeducation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d3c122c97700270d0f47cfa59578e672c1ffb7a5c4f040c7e1cdb0d661ec18d
products:
  - Public Sector
---

# PersonEducation

Represents information about the professional education for a person. 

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

### HealthcareProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person in a provider role whose education details are represented by this record.

    This field is a relationship field.

-   **Relationship Name**: HealthcareProvider
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareProvider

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

