---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff6ec4b77ebcdd35140deef0ae0d09cbc30926442cbe67524fdbe7751feeda2
title: CaseProceeding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-caseproceeding.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseproceeding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86b38177ce177876d372bc87d4ed29e62144d931de3a70fd5e7fd11b3ed83340
products:
  - Public Sector
---

# CaseProceeding

Represents a legal and formal demand for the enforcement of an individual’s rights against another party in a court of justice. This object is available in API version 58.0 and later.

This object has the following fields.

## Fields

### AddressId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Address of the location where the case proceeding is being conducted.

    This field is a relationship field.

-   **Relationship Name**: Address
-   **Relationship Type**: Lookup
-   **Refers To**: Address

### ApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The relationship between case proceeding and a business license application or an individual application.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Application
-   **Relationship Type**: Lookup
-   **Refers To**: BusinessLicenseApplication, IndividualApplication

### CaseFilingDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The data and time when the case proceeding was initiated.

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The case associated with the case proceeding record.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Relationship Type**: Lookup
-   **Refers To**: Case

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the case proceeding record.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the case proceeding was completed.

### ExternalCaseIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of the related case in an external system.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier for this case proceeding.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the case proceeding record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the case proceeding record owner. Available in API version 62.0 and later.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RelatedCaseProceedingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of a case proceeding related to this case proceeding.

    This field is a relationship field.

-   **Relationship Name**: RelatedCaseProceeding
-   **Relationship Type**: Lookup
-   **Refers To**: CaseProceeding

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time from when the case proceeding began.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the case proceeding.
-   **Possible values**:

    -   `Completed`
    -   `Planned`

### SubType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The subtype of the case proceeding.
-   **Possible values**:

    -   `Appeal`
    -   `Disposition`
    -   `Review Hearing`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of case proceeding.
-   **Possible values**:

    -   `Board Proceeding`
    -   `Court Action`
    -   `Mediation`
    -   `Warrant Request`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [CaseProceedingFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CaseProceedingHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CaseProceedingOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm) (API version 62.0)

    - : Sharing rules are available for the object.

- [CaseProceedingShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) (API version 62.0)

    - : Sharing is available for the object.

