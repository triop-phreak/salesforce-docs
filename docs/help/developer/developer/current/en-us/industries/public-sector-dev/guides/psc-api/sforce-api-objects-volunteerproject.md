---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38f7c7f91aa8ccf7185e5c522e261e42b219f95139bd5eafaaa2af4294e4c772
title: VolunteerProject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-volunteerproject.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-volunteerproject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae8c5c63743772041cfd5b6837602173873b2e678e59582941ebd72b0b67685d
products:
  - Public Sector
---

# VolunteerProject

Represents information about activities that must be carried out within a certain time frame, at a specified location, by one or more volunteers.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CancelationReason

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The reason why this volunteer opportunity was canceled.

### CanceledById

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Lookup to the user, person account, or contact who canceled this volunteer project.

### CanceledTime

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the volunteer opportunity was canceled.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the volunteer project.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The date and time when the volunteer project ended.

### ExternalDescription

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description that appears when this volunteer project is published on the community.

### IsPublishedOnWeb

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the volunteer project is published on the community.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user accessed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the location of this volunteer project.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the volunteer project.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Lookup to the user who owns this volunteer project.

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The date and time when the volunteer project starts.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The current status of the volunteer project.
-   **Possible values**:

    -   `Active`
    -   `Canceled`
    -   `Completed`

### VolunteersRequired

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The number of volunteers required for the volunteer project.

