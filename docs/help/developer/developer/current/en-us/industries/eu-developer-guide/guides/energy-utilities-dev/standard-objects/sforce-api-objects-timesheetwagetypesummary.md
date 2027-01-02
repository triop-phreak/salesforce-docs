---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80cb46185785cde40fc8563f2f6d9ef7317189225337ed8e7e0449896284adb2
title: TimeSheetWageTypeSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-timesheetwagetypesummary.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-timesheetwagetypesummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6215ed04fcc8dc3ae4895a173f7ef33e03e1771aa630dce780cf2d1b1bde900e
products:
  - Energy and Utilities
---

# TimeSheetWageTypeSummary

Represents a summary of the type of wages earned by a field service resource. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DoubleTimeHours

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of hours that a service resource works during a double-time shift as defined in labor agreements.

### DoubleTimeMinutes

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of minutes that a service resource works during a double-time shift, as defined in labor agreements.

### EndTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time when the time sheet entry ends.

### RegularTimeHours

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of hours that a service resource works during a regular shift as defined in labor agreements.

### RegularTimeMinutes

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of minutes that a service resource works during a regular shift, as defined in labor agreements.

### ServiceResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The service resource associated with the time sheet. This field is a relationship field.
-   **Relationship Name**: ServiceResource
-   **Refers To**: ServiceResource

### StartTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The time when the time sheet entry starts.

### TimeAndHalfMinutes

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of minutes that a service resource works during a time-and-a-half shift, as defined in labor agreements.

### TimeSheetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The time sheet associated with the time sheet wage type summary. This field is a relationship field.
-   **Relationship Name**: TimeSheet
-   **Relationship Type**: Master-detail
-   **Refers To**: TimeSheet (the master object)

### TimeandHalfHours

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of hours that a service resource works during a time-and-a-half shift as defined in labor agreements.

### UnpaidTimeHours

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of unpaid hours when a service resource takes a break during working hours, as defined in labor agreements. This time isn't part of the service resource’s working hours.

### UnpaidTimeMinutes

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of unpaid minutes when a service resource takes a break during working hours, as defined in labor agreements. This time isn't part of the service resource’s working hours.
