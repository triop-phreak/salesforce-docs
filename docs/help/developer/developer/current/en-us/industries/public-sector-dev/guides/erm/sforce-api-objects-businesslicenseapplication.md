---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42fc0ab200ce6ef75aafc12155635752f4f4820ca13f49a688fd70ea47ae8b9c
title: BusinessLicenseApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/erm/sforce-api-objects-businesslicenseapplication.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-businesslicenseapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c8f1fef6c19564ab679b1173aa50d96844d80b41f9124bc9f5629cd8b93a1c4
products:
  - Public Sector
---

# BusinessLicenseApplication

Represents an application form submitted by a business owner. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the applicant’s account.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### AdditionalLocationDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional text describing the applicant’s location.

### AmountPaid

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount paid by the applicant.

### ApplicantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the individual who is submitting the business license application.

    This field is a relationship field.

-   **Relationship Name**: Applicant
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### ApplicationCaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the case associated to the application.

    This field is a relationship field.

-   **Relationship Name**: ApplicationCase
-   **Relationship Type**: Lookup
-   **Refers To**: Case

### ApplicationCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Categorizes the ways an application can be processed.
-   **Possible values**:

    -   `Basic`
    -   `Early Decision`
    -   `Special`
    -   `Regular Decision`

### ApplicationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of the application.
-   **Possible values**:

    -   `Change Of Circumstance`—Available in API versions 62.0 and later.
    -   `ChangeOfCircumstance`—Available in API versions 60.0 and 61.0.
    -   `New`
    -   `Recertification`—Available in API version 60.0 and later.
    -   `Renewal`
    -   `Transfer`
    -   `Undergraduate`
    -   `Graduate`
    -   `International`

### AppliedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date the application was submitted.

### ApprovedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date the application was approved.

### BusinessTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the business activity associated with the application.

    This field is a relationship field.

-   **Relationship Name**: BusinessType
-   **Relationship Type**: Lookup
-   **Refers To**: BusinessType

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The service category for the application.
-   **Possible values**:

    -   `License`
    -   `Permit`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description for the application.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### LicensePermitNameId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the issued license or permit for this application.

    This field is a relationship field.

-   **Relationship Name**: LicensePermitName
-   **Relationship Type**: Lookup
-   **Refers To**: BusinessLicense

### LicenseTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the type of license associated with this application.

    This field is a relationship field.

-   **Relationship Name**: LicenseType
-   **Relationship Type**: Lookup
-   **Refers To**: RegulatoryAuthorizationType

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated unique identifier for the application.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user that owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PaymentDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when payment was received from the applicant.

### PrimaryOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the primary business owner associated with the business license application.

    This field is a relationship field.

-   **Relationship Name**: PrimaryOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### RequirementsCompleteDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when all requirements were met for approval of the application.

### SavedApplicationRefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the saved application.

    This field is a relationship field.

-   **Relationship Name**: SavedApplicationRef
-   **Relationship Type**: Lookup
-   **Refers To**: PreliminaryApplicationRef

### SiteAddress

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: Full address of the business location.

### SiteCity

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: City of the business location.

### SiteCountry

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Country of the business location.

### SiteGeocodeAccuracy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The expected precision of the latitude and longitude values provided for the business.
-   **Possible values**:

    -   `Address`
    -   `Block`
    -   `City`
    -   `County`
    -   `ExtendedZip`
    -   `NearAddress`
    -   `Neighborhood`
    -   `State`
    -   `Street`
    -   `Unknown`
    -   `Zip`

### SiteLatitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Latitude for the business location.

### SiteLongitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Longitude for the business location.

### SitePostalCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Postal or zip code for the business location.

### SiteState

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: State or province code for the business location.

### SiteStreet

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Street address for the business location.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The submission and approval status of the application.
-   **Possible values**:

    -   `Application Accepted`
    -   `Approved`
    -   `Approved with Conditions`
    -   `Canceled`
    -   `In Review`
    -   `Inspection Phase`
    -   `Submitted`

### WasReturned

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether a submitted application was sent back to the applicant due to errors.
-   **Default value**: `false`

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BusinessLicenseApplicationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 55.0)

    - : Change events are available for the object.

- [BusinessLicenseApplicationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BusinessLicenseApplicationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [BusinessLicenseApplicationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [BusinessLicenseApplicationShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Share is available for the object.

