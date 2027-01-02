---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e96c536ce065a3af06a6ab5e12260173ff9ced5a7fcf9cd4c599f9971f200b5f
title: PetitionDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce_api_objects_petitiondecision.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_petitiondecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22207cf1e26d2c738352f9657cf0a29684368fae6d3cec39a12fd44c27ec8625
products:
  - Education
---

# PetitionDecision

Represents an independently evaluated decision for a petition managed through a case. Captures the petition type, petition source, eligibility, approval outcome, and resulting business record. A case can have multiple petition decision records when different aspects of the same petition are evaluated separately. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount approved to be partially reduced or fully waived.

### ApprovedDueDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time approved for the petition decision.

### ApprovedNumericValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The numeric value approved for reduction or waiver.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
    Possible values are:
    - USD—U.S. Dollar

    The default value is USD.

### DecisionAuthorityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user associated with the petition decision.

    This field is a relationship field.
-   **Relationship Name**: DecisionAuthority
-   **Refers To**: User

### DecisionComments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments provided by the approver about the petition decision.

### DecisionDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the petition decision was approved or rejected.

### EligibleAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum amount eligible to be reduced or waived.

### EligibleDueDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time by which the activity is due.

### EligibleNumericValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum numeric value eligible for reduction or waiver.

### IsAutoApproved

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the petition is automatically approved (true) or not (false).

    The default value is false.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated string or number assigned to a record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PetitionDecisionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of decision for which the request is raised and processed.

### PetitionRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The case associated with the petition decision.

    This field is a relationship field.
-   **Relationship Name**: PetitionRequest
-   **Refers To**: Case

### PetitionSourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The invoice or regulatory code violation associated with the petition decision.

    This field is a polymorphic relationship field.
-   **Relationship Name**: PetitionSource
-   **Refers To**: Invoice, RegulatoryCodeViolation

### PetitionTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The petition type associated with the petition decision.

    This field is a relationship field.
-   **Relationship Name**: PetitionType
-   **Refers To**: PetitionType

### PetitionTypePetitionableOtcmId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The petition type petitionable outcome associated with the petition decision.

    This field is a relationship field.
-   **Relationship Name**: PetitionTypePetitionableOtcm
-   **Refers To**: PetnTypePetitionableOtcm

### ResultantContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The credit memo, action plan, invoice, or regulation clause version learning related record associated with the petition decision.

    This field is a polymorphic relationship field.
-   **Relationship Name**: ResultantContext
-   **Refers To**: ActionPlan, CreditMemo, Invoice, RgltyCodeViolRegClVer

### RuleIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rule execution identifier that's associated with the petition decision.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the lifecycle status of the petition decision.
    Possible values are:
    - Approved
    - InProgress—In Progress
    - Rejected
    - Requested




