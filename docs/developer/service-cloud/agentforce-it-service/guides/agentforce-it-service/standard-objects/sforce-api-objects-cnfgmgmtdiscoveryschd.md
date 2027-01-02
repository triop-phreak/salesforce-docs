---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 514ba37600e3a518fbaa0075466c733f9578403e7ecdfabd412debb44a1e6dd2
title: CnfgMgmtDiscoverySchd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoveryschd.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryschd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a89e291062790406aace6de9a13376ecab3ce57cc20064fb61829c2dac6f5a9
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoverySchd

Represents the definition of a schedule that controls when a discovery scan should run. For example, a daily or weekly cron-based schedule for scanning cloud infrastructure. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### CronExpression

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Full cron expression representing the scan schedule.

### Days

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the day-of-month component of the cron schedule.

### Hours

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the hours component of the cron schedule.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the date an object was last referenced.

### LastScanSchedule

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the last discovery scan was initiated.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the date an object was last viewed.

### Minutes

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the minutes component of the cron schedule.

### Months

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the months component of the cron schedule.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: Name of the cron schedule.

### NextScanSchedule

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the next discovery scan is scheduled to run.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Refers to a unique identifier that designates the user. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Seconds

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the seconds component of the cron schedule.

### TimeZone

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Time zone in which the cron schedule is evaluated.

### Weeks

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the day-of-week component of the cron schedule.

### Years

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Specifies the years component of the cron schedule.

