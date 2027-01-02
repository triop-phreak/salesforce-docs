---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aeb29a70e3564b01df70ad87e9dc3f5b657826b263047d8b414b8b267940b68
title: ConcurApexLimitEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-concurapexlimiteventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-concurapexlimiteventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c3d26d2a4196b19b58e69460acd2f072192c8122c4cc6cb1d7f71e7e904d77b
products:
  - Salesforce Platform
---

# ConcurApexLimitEventLog

Concurrent Apex Limit event logs contain information about long-running concurrent Apex requests in your org that Salesforce terminated after reaching your org’s concurrency limit. Requests with an established Apex context that execute for 5 seconds are counted towards your org’s limit of concurrent long-running requests. (Asynchronous requests don’t count towards the limit.) When the long-running requests exceed the org default limit, additional long-running requests are denied.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### RequestCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Count of requests with an established Apex context executing for longer than 5 seconds in your org.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `RequestIdentifier`. For example: `3nWgxWbDKWWDIk0FKfF5DV`.

### RequestLimit

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Maximum count of requests with an established Apex context that can execute for longer than 5 seconds. When `RequestCount` reaches this limit, then additional long-running Apex requests are terminated. (Asynchronous requests don’t count towards the limit.) See *Apex Developer Guide*: [Lightning Platform Apex Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm#in_topic_non_transactional_gov_limits_section). For example: `10`.

### RequestUri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URI of the long-running Apex request that Salesforce terminated. For example: `/apex/ApexClassName`.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

