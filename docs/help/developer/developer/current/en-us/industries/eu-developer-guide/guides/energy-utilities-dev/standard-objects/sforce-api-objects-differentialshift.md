---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1ccc31f0d50153ddca73e603bedc82c72c867d07b48de7665bc1edbb502efeb
title: DifferentialShift
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-differentialshift.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-differentialshift.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca4fb33192d4cd76d2bda7a8e61dee207dafedd27e2e7a4c97772f5c0000f344
products:
  - Energy and Utilities
---

# DifferentialShift

Represents a collection of fields to store the information about shifts different from the normal shifts of a resource. These shifts are marked against the timesheet entries. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the differential shift.

### External ID

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external ID associated with the differential shift.

### Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record ID of the differential shift.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the differential shift.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the differential shift is active (true) or not (false).
-   **Default value**: `false`

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the date when the differential shift starts.

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the date when the differential shift ends.

