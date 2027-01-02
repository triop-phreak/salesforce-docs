---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5c6dbeb72a16ed24f6183a7be94e7a29fc4a5815945ad1ea53b10a7d0740902
title: BoardCertification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-boardcertification.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-boardcertification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a2e51a10eae48fab92f74a0077431ad46bb16037ecb2282276cb09e1ef5aa86
products:
  - Public Sector
---

# BoardCertification

Represents the practitioner's board certifications such as being board-certified in cardiology and cardiovascular disease.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Special Access Rules

This object is available if Talent Recruitment Management is enabled in your org. To access the object, you need one of these permission sets.

|User Type|Permission Set|
|---------|--------------|
|Internal Users|Talent Recruitment Management Specialist Access|
|Salesforce Platform Users|Talent Recruitment Management Hiring Manager Access<br/> OR<br/> Talent Recruitment Management Employee Access|
|Customer and Partner Community Users|Talent Recruitment Management Applicant Access|

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Account that this healthcare provider is associated with.

### BoardName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the organization providing the board certification.

### CertificationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of certification.

### CurrentCertificationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date of most recent board certification.

### EffectiveFrom

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which this certification is effective.

### EffectiveTo

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this certification is no longer effective.

### ExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Update
-   **Description**: Expiration date of the board certification.

### HealthcareProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Healthcare provider that this board certification is associated with.

    This field is a relationship field.

-   **Relationship Name**: HealthcareProvider
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareProvider

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the provider.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### PractitionerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Practitioner that this certification is associated with.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: System from which the record was sourced.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the system from which the record was sourced.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the certification.

### TerminationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Termination date for this provider.

### TerminationReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reason for termination.

### VerificationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the board certification was verified.

    Available in API version 64.0 and later.


### VerificationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted Picklist, Sort, Update
-   **Description**: The status of the board certification's verification.

    Available in API version 64.0 and later.


## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BoardCertificationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 60.0)

    - : Change events are available for the object.

- [BoardCertificationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BoardCertificationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [BoardCertificationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [BoardCertificationShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

