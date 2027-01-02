---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79beaffa23c4a2eb17e335c1db3e1d8b5bf239145d0dcadbfc4932aff1ee12d5
title: ActionPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplantemplate-pec.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplantemplate-pec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8901f7928f89e03d5e075e8c2fa1e321545a6cae578d3a5e8ea20ba80b9378e3
products:
  - Life Sciences
---

# ActionPlanTemplate

Standard and custom fields extend the standard ActionPlanTemplate object to represent a template which defines the number and length of compliance program cycles.

The ActionPlanTemplate object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Provider Engagement Compliance. To learn about the fields that are used in Key Account Management, see the ActionPlanTemplate object documentation in the Key Account Management section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the type of action plan.
-   **Possible values**:

    -   `PrvdEngmtCompliance`—Provider Engagement Compliance

### IsPreCycleRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether pre cycle is required for the provider engagement compliance (true) or not (false).
-   **Default value**: `false`

### IsStopAllowAfterCompletion

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the provider engagement compliance can be cancelled after it is completed (true) or not (false). This field is available in API version 63.0 and later.
-   **Default value**: `false`

### LastCycleBehavior

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates the last cycle behavior for the provider engagement compliance. This field is available in API version 63.0 and later.
-   **Possible values**:

    -   `CreateWithComplianceEndDate`—Create With Compliance End Date
    -   `CreateWithCycleEndDate`—Create With Cycle End Date
    -   `DoNotCreate`—Do Not Create

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the action plan template.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RestartBehaviorType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates the restart behavior for the provider engagement compliance. This field is available in API version 63.0 and later.
-   **Possible values**:

    -   `NotAllowed`—Not Allowed
    -   `Restart`
    -   `Resume`

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into this object.

### TargetEntityType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the entity for which the action plan template is created.
-   **Possible values**:

    -   `Account`

