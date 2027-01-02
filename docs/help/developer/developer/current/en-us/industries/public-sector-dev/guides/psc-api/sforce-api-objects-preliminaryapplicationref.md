---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fc697ce9a4f65a359fe420f33eb6051ccb8459de987e9c952014dcc9ae3e877
title: PreliminaryApplicationRef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-preliminaryapplicationref.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-preliminaryapplicationref.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8d86ea8d6b1302a3889746d0fc6f1905bc4ed93a659703822fd8ce700a1a08a
products:
  - Public Sector
---

# PreliminaryApplicationRef

Represents the saved applications and pre-screening forms. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`, `search()`

## Fields

### ApplicantInformation

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The information about the applicant provided in the application form.

    Available in API version 62.0 and later. Talent Recruitment Management must be enabled.


### ApplicationName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the preliminary application.

### ApplicationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of application.
-   **Possible values**:

    -   `ApplicationForm`—Application Form
    -   `BusinessLicenseApplication`—Business License Application
    -   `BusinessPrescreening`—License Requirement Assessment
    -   `IndividualApplication`—Individual Application
    -   `PublicComplaint`—Public Complaint

### BusinessAccountNameId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the business account related to the application.

    This field is a relationship field.

-   **Relationship Name**: BusinessAccountName
-   **Refers To**: Account

### IsSubmitted

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the application was submitted.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the preliminary application.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner who owns the record.

### SavedApplicationUrl

-   **Type**: url
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Relative path of the saved application.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [PreliminaryApplicationRefFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

- [PreliminaryApplicationRefHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

- [PreliminaryApplicationRefOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [PreliminaryApplicationRefShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Share is available for the object.

