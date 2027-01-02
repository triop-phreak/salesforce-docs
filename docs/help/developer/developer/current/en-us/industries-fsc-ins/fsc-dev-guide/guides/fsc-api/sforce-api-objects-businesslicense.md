---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b382cb7b84e6104180bb2ea3f21036ef5285ddd8b34984e0a3741902930b1129
title: BusinessLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-businesslicense.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-businesslicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a21144e5351042afe24256dc0bf26bd54d0669be170730d698c0b7641a076da
products:
  - Financial Services
---

# BusinessLicense

Represents the licenses of a party role like healthcare provider or producer.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the organization holding the license.

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the person who holds the license and is listed as a contact.

### Identifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Issuer's ID for the licensee.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the license is active.

### Issuer

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: License issuer's name.

### JurisdictionCountry

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Country where license is valid.

### JurisdictionOther

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of other jurisdiction.

### JurisdictionState

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: State where license is valid.

### JurisdictionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Jurisdiction for the license. Example values:

    -   State
    -   County
    -   Province
    -   Country

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### LicenseClass

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The class that the distributor’s license belongs to. This field is available from API version 48.0 and later.
-   **Possible values**:

    -   `Insurance Producer`
    -   `Managing General Agent`
    -   `Public Adjuster`

### LineOfAuthority

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The line of authority that the distributor is licensed for. This field is available from API version 48.0 and later.
-   **Possible values**:

    -   `Accident & Health or Sickness`
    -   `Casualty`
    -   `Property`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the business or professional license.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### PeriodEnd

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: License's expiration date.

### PeriodStart

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: License's effective start date.

### ResidenceStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Residence status of the producer. This field is available from API version 48.0 and later.
-   **Possible values**:

    -   `Non-resident`
    -   `Resident`

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Current status of the license. Example values:

    -   Inactive
    -   Revoked
    -   Draft
    -   Verified

### UserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Person who holds the license and is listed as a user.

### VerificationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Current status for the license. Example values:

    -   Authorized
    -   Pending
    -   Unverified

### VerifiedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: License was validated on this date.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BusinessLicenseChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change event tracking is available for the object.

- [BusinessLicenseFeed](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BusinessLicenseHistory](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [BusinessLicenseOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [BusinessLicenseShare](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

