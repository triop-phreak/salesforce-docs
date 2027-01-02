---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fe9a83fe6dc0a7a8377e15a02e2d9e50f5716b202341edda2eaccd3b55107fa
title: AuthLocationAccessSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-authlocationaccessschedule.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-authlocationaccessschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 774d4220b0aa8301a05a6a4adb27832ca32c5c1ed7c9d0455923897b18899844
products:
  - Public Sector
---

# AuthLocationAccessSchedule

Represents the operating hours during a specified period in which authorization is valid for a place. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`, `search()`

## Fields

### AuthApplPlaceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated authorization and place.

### AuthEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: End date of the authorization period.

### AuthStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Start date of the authorization period.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the authorization location access schedule.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the authorization location access schedule record owner.

### WorkDay

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Days during which the authorization is valid.

### WorkEndTime

-   **Type**: time
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time when the authorization ends.

### WorkStartTime

-   **Type**: time
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time when the authorization starts.

