---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87ed0c4a30f308d3ca210a40019006ff67ae7c16b0374a45c70f060cd20cc4b9
title: Release
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-release.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-release.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 114a9eda3add5c67ec8428f63b844ce136869f719b08d48cfab61cbc5134b590
products:
  - Agentforce IT Service
---

# Release

Represents a release for service management operations, such as incidents, problems, and change requests. A release is a period during which new or updated service operations are deployed. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ActualDuration

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The actual duration for a release in days, calculated as the difference between the actual end date and the actual start date.

### ActualEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual date and time on which a release ended.

### ActualStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual date and time on which a release started.

### ClosingSummary

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The closing summary for each release state and includes relevant comments regarding the release state.

### DeploymentDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The deployment date of a release. Defaults to the planned end date if no deployment date is specified.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of a release.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of a release.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who owns the record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PlannedDuration

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The planned duration for a release in days, calculated as the difference between the planned end date and the planned start date.

### PlannedEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time on which a release is planned to end.

### PlannedStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time on which a release is planned to start.

### Priority

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the urgency of a release, such as critical, high, moderate, and low. Values are `Critical`, `High`, `Low`, or `Moderate`.

### ReleaseOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The group or user who owns a release. This field is a polymorphic relationship field.
-   **Relationship Name**: ReleaseOwner
-   **Refers To**: Group, User

### RequestedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who created or requested the release. This field is a relationship field.
-   **Relationship Name**: RequestedBy
-   **Refers To**: User

### RiskLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the risk level of a release, such as low, medium, and high, which are represented as green, amber, and red, respectively. Values are `High`, `Low`, or `Medium`.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the current status of a release.
-   **Possible values**:

    -   `Canceled`
    -   `Closed`
    -   `Completed`
    -   `In Progress`
    -   `New`
    -   `Rolled Back`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of a release, such as major, minor, or an upgrade.
-   **Possible values**:

    -   `Emergency`
    -   `Major`
    -   `Minor`
    -   `Others`
    -   `Patch`
    -   `Upgrade`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The usage type for the release. Values are `ServiceManagement`—Service Management.

