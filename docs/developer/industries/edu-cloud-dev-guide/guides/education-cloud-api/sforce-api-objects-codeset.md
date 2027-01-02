---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24e69b69770200b8a852e5313f8b91d5dca54ec11943236b33856ca949bbc6ea
title: CodeSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-codeset.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-codeset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c4a6d1c3bc3f9b5a08e819351a677d54157847b668651bf64d999399387cef
products:
  - Education
---

# CodeSet

Represents various industry defined codes in the context of their systems and versions of those systems. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order in which the code set entry appears in the user interface.

### IsCountedTowardAbsence

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance outcome counts toward the absence total (true) or not (false).
-   **Default value**: `false`

### IsCountedTowardAttendanceRate

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance outcome is included in the attendance rate calculation (true) or not (false).
-   **Default value**: `false`

### IsCountedTowardTardy

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance outcome counts toward the tardy total (true) or not (false).
-   **Default value**: `false`

### IsEarlyDeparture

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance outcome represents an early departure (true) or not (false).
-   **Default value**: `false`

### IsExcusedAbsence

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the absence is excused (true) or not (false).
-   **Default value**: `false`

### IsRemote

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the attendance outcome is remote (true) or not (false).
-   **Default value**: `false`

### ScopeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the institutional context that the attendance code applies to.
-   **Possible values**:

    -   `All Environments`
    -   `Higher Education`
    -   `K-12`

For more information, see [CodeSet in Health Cloud](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_CodeSet.htm).

