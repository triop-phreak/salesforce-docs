---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ded9d45fa8d4e4d9cb2ec6b9c131b197c394290d7112c2ec09877585d52483d1
title: DisposalOrderShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-disposalordershare.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalordershare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd21c336c53e263d9e52b4064ff1e63af5f7eb3002492736307b55e8b9a091ab
products:
  - Agentforce IT Service
---

# DisposalOrderShare

Represents a sharing entry on a disposal order. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccessLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The level of access that the user or group has to the disposal order.
-   **Possible values**:

    -   `All`—Owner
    -   `Edit`—Read/Write
    -   `Read`—Read Only

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The disposal order associated with the sharing entry. This field is a relationship field.
-   **Relationship Name**: Parent
-   **Refers To**: DisposalOrder

### RowCause

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The reason why the user or group is granted access to the disposal order.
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

