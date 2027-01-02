---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec052714c58bafca4dba36e36956ec281123449384ca989c959d32c7cc4b7d26
title: GraphQlQueryEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-graphqlqueryeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-graphqlqueryeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b13bdadb1d530573b9d9f90176d6fd02f3ce2934d3e5b71a0e385674a58edb38
products:
  - Salesforce Platform
---
# GraphQlQueryEventLog

GraphQL Query events contain information about executed queries, including total execution time, the number of invocations, and any reported errors..

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- This object is read-only and requires access to Event Monitoring. The org must have access to event log objects (`EventMonitoring.orgCanAccessEventLogObjects`) and a user must have read access to event log objects (`EventMonitoring.userCanReadEventLogObjects`).

## Fields

### ActualCost

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The actual cost of the GraphQL query execution.

### AppType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The invocation application of the GraphQL request.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** IP address of the client employing salesforce.com services.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of cpu cycles used by the request

### ElapsedTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total time taken to execute the query.

### EstimatedCost

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The estimated upper-bound cost of the GraphQL query.

### Exception

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The exception, if one is thrown.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A system identifier associated with the GraphQL query event log record.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

### OperationName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operation name for the GraphQL query.

### QueryLength

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total number of characters in a query.

### QueryString

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The full GraphQL query.

### RawSoqlRecordsSize

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The response size, in bytes, from raw SOQL records.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time that the request took in milliseconds.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### TrackedExpensiveFetcherSize

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The response size, in bytes, from tracked expensive data fetchers.

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URI of the page that’s receiving the request.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API.

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of user license.

Possible values are:

- `CsnOnly`—Users whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users.
- `CspLitePortal`—CSP Lite Portal license. Users whose access is limited because they’re organization customers and access the application through a customer portal or an Experience Cloud site.
- `CustomerSuccess`—Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal.
- `Guest`—Users whose access is limited so that your customers can view and interact with your site without logging in.
- `PowerCustomerSuccess`—Power Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal. Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
- `PowerPartner`—Power Partner license. Users whose access is limited because they’re partners and typically access the application through a partner portal or site.
- `SelfService`—Users whose access is limited because they’re organization customers and access the application through a self-service portal.
- `Standard`—Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses, and admins for this org.

### Variables

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The variables supplied to the GraphQL query.

