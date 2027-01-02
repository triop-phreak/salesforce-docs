---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d99eb6e09f82fb30ad6a80f60b4981d15106c27f610605e2cce62af11110c68
title: TimeSheet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-timesheet.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-timesheet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1109baa1f11368191a76774971b5d26d05ab5a0646392ca9a886aee039e5733c
products:
  - Energy and Utilities
---

# TimeSheet

Represents a schedule of a service resource’s time in Field Service or Workforce Engagement.  This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date and time of a job in the time sheet.

### HasShiftEnded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the field service worker's shift has ended.
-   **Default value**: `false`

### PayGradeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The pay grade associated with the time sheet. This field is a relationship field.
-   **Relationship Name**: PayGrade
-   **Refers To**: PayGrade

### ServiceCrewMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service crew member associated with the time sheet. This field is a relationship field.
-   **Relationship Name**: ServiceCrewMember
-   **Refers To**: ServiceCrewMember

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date and time of a job in the time sheet.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the time sheet.
-   **Default value**: `New`
-   **Possible values**:

    -   `Approval Pending`
    -   `Approved`
    -   `Error`
    -   `New`
    -   `Rejected`
    -   `Reviewed`
    -   `Submitted`
    -   `Validation In Progress`

### StatusComment

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comment added with a status change to a time sheet.

### VehicleDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of vehicle used by the field service technician. This field is a relationship field.
-   **Relationship Name**: VehicleDefinition
-   **Refers To**: VehicleDefinition

### VehicleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service resource's vehicle associated with the time sheet. This field is a relationship field.
-   **Relationship Name**: Vehicle
-   **Refers To**: Vehicle
