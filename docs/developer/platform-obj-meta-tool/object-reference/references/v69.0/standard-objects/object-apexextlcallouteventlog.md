---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66cceb35c02c979ef47eecdeb4d073d3593748e2a8a649abb0e47b8ed43eadd8
title: ApexExtlCalloutEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apexextlcallouteventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexextlcallouteventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d566cb83abbf0a16b85ffe5f5730c28c726b4037fa2bff72446f52d17bee31b
products:
  - Salesforce Platform
---

# ApexExtlCalloutEventLog

Apex Extl Callout EventLog represent external data callouts via custom adapters for Salesforce Connect.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### Action

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Action performed by the callout.

### ExecuteTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### FetchTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Duration (in milliseconds) it takes to retrieve the query results from the external system.

### IsSuccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the query was successful (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Message

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Error or warning message associated with the failed call.

### ObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of event. The value is always BulkApi2.

### QueryFilter

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Field expressions to filter the rows to return. Corresponds to `WHERE` in SOQL queries.

### QueryLimit

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Maximum number of rows to return for a query. Corresponds to `LIMIT` in SOQL queries.

### QueryOffset

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Number of rows to skip when paging through a result set. Corresponds to `OFFSET` in SOQL queries.

### QueryOrderBy

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Field or column to use for sorting query results, and whether to sort the results in ascending (default) or descending order. Corresponds to `ORDER BY` in SOQL queries.

### QuerySelect

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Comma-delineated list of fields being queried. Corresponds to `SELECT` in SOQL queries.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same` RequestIdentifier.` For example: 3nWgxWbDKWWDIk0FKfF5DV.

### RowCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of records in the result set.

### RowsFetched

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Number of rows fetched by the callout.

### Subqueries

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Number of subqueries this query has been split into.

### Throughput

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Number of records retrieved in one second.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### TotalTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** How long it takes (in milliseconds) to prepare and execute the query and to retrieve the query results.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

