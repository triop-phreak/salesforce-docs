---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02c3b6330105a42aeb2fa0d52821258bd9706f92f4ae4a99ae7deeef6df1bf81
title: Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-program.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b289a0a08fddb232b97226fa894257f94752adb848e6a86ef337cf757844b30f
products:
  - Education
---

# Program

Represents information about the enrollment and disbursement of benefits in a program. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Format

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the format in which the program is offered.
-   **Possible values**:

    -   `Hybrid`
    -   `In person`
    -   `Virtual`

### OmniProcessId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The omniscript that runs the prerequisite questionnaire for program enrollment.

    This field is a relationship field.

-   **Relationship Name**: OmniProcess
-   **Relationship Type**: Lookup
-   **Refers To**: OmniProcess

### ShouldShowOnLearnerPortal

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether the program is shown on the learner portal (true) or not (false).
-   **Default value**: `false`

### SuccessTeamId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The success team associated with the Program.

    This field is a relationship field.

-   **Relationship Name**: SuccessTeam
-   **Relationship Type**: Lookup
-   **Refers To**: SuccessTeam

For more information, see [Program in Nonprofit Cloud](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_program.htm).

