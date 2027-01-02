---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b291b18a2450b506feca380f3185eeaea0c38c56698b955466cc0b0ce598defa
title: Holiday
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-holiday.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-holiday.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a168d18fff76c551d13074df99fca59448d01c320b294fff8c96270f3fe80e41
products:
  - Automotive
---

# Holiday

Represents a period during which a service resource is unavailable for appointment scheduling. Recurring holidays are not supported in Automotive Cloud. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Automotive Scheduler must be enabled.

## Fields

### `Description`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text description of the holiday.

### `EndTimeInMinutes`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end time of the holiday in minutes.

### `IsAllDay`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the duration of the holiday is all day (true) or not (false). The default value is `false`.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the holiday.

### `StartTimeInMinutes`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start time of the holiday in minutes.

