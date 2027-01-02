---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47b55866b941ba3d19315cc24200a9c65c66067c16138d21e81969c2c796ebd3
title: CertificateOfDisposalShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-certificateofdisposalshare.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-certificateofdisposalshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3fffa99a56b3d1a60c6f0c7ab7cc9d33a4c61b6bd695c7a2f766cb85f8a77a6
products:
  - Agentforce IT Service
---

# CertificateOfDisposalShare

Represents a sharing entry on a certificate of disposal. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccessLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The level of access that the user or group has to the certificate of disposal.
-   **Possible values**:

    -   `All`—Owner
    -   `Edit`—Read/Write
    -   `Read`—Read Only

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The certificate of disposal associated with the sharing entry. This field is a relationship field.
-   **Relationship Name**: Parent
-   **Refers To**: CertificateOfDisposal

### RowCause

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The reason why the user or group is granted access to the certificate of disposal.
-   **Possible values**:

    -   `ALMAssignmentSharing`—Actionable List Member Sharing Rule
    -   `CompliantDataSharing`—Compliant Data Sharing
    -   `GuestParentImplicit`—Associated guest user sharing
    -   `GuestPersonImplicit`—Associated Guest User Sharing
    -   `GuestRule`—Guest User Sharing Rule
    -   `ImplicitChild`—Account Sharing
    -   `ImplicitParent`—Associated record owner or sharing
    -   `ImplicitPerson`—Person Contact
    -   `LSC4CEAutoShare`—Lifesciences Commercial Auto Share
    -   `LearningAssignment`—Learning Assignment Share
    -   `LearningAssignmentImplicit`—Learning Assignment Implicit Share
    -   `LearningItemAssignment`—Learning Item Assignment Share
    -   `Manual`—Manual Sharing
    -   `MfgTargetShare`—Manufacturing Target Sharing Rule
    -   `ObligationAssigneeShare`—Obligation Assignee Share
    -   `Owner`
    -   `Rule`—Sharing Rule
    -   `SharingRecordCollection`—Record Collection
    -   `SurveyShare`—Survey Sharing Rule
    -   `Team`—Sales Team
    -   `Territory`—Territory Assignment Rule
    -   `Territory2AssociationManual`—Territory Manual
    -   `Territory2Forecast`—Territory assignment for forecasting and reporting
    -   `Territory2SplitsForecast`—Territory Splits Share
    -   `TerritoryManual`—Territory Manual
    -   `TerritoryRule`—Territory Sharing Rule

### UserOrGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The user or group associated with the sharing entry. This field is a polymorphic relationship field.
-   **Relationship Name**: UserOrGroup
-   **Refers To**: Group, User

