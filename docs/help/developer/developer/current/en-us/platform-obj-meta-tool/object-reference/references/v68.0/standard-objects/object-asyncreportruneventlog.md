---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f270195813e02cd17c9ca9e57fee4b47a3f6a0d2cd92c6f2154e46882e193275
title: AsyncReportRunEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-asyncreportruneventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncreportruneventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af5d31baad058bef639277fa49732f0527a5c6d910b0d854b5a175d66852f690
products:
  - Salesforce Platform
---
# AsyncReportRunEventLog

Async Report Run Event Log is used for reporting scheduled requests. This category includes dashboard refreshes, asynchronous reports, schedule reports, and analytics snapshots.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### AverageRowSize

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The average row size (in bytes) of all rows in the Asynchronous Report Run event.

### BucketCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of buckets used in the report.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”. For example: `96.43.144.26`.

### ColumnCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of columns in the report.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DashboardIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the dashboard that was run.

### DatabaseBlocks

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** How much activity is occurring in the database.

### DatabaseCpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time (in milliseconds) to complete the request.

### DatabaseTotalTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Total time spent in OracleJdbc calls, counting the Jdbc driver, Network, and Oracle time for execs, fetches, and get-connection.

### DisplayType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Possible values are:

- D—Dashboard
- S—Show Details
- H—Hide Details

### ExceptionFilterCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of exception filters used in the report.

### IsPreview

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** This field is reserved for future use.

The default value is `false`.
- **Default value:** false

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring. For example: `GeJCsym5eyvtEK2I`.

### ObjectName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For a custom-entity report type, this field contains the ID of the custom object that the report is based on. The ID isn't the object's API name. For a standard report type, this field is empty.

### Origin

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Where the report is being executed, such as from a UI (Classic, Lightning, Mobile), through an API (synchronous, asynchronous, Apex), or through a dashboard.

### RenderingType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Describes the format of the report output in Salesforce Classic. If the report was exported in Lightning Experience, this field is blank.

### ReportIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The report’s ID.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same` RequestIdentifier.` For example: 3nWgxWbDKWWDIk0FKfF5DV.

### RequestStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The status of the request for a page view or user interface action.

For example:

- `S`—Success. Salesforce handled the request successfully. If an Apex controller throws an exception, this status is also returned.
- `F`—Failure. Typically 4xx or 5xx HTTP codes, such as no permission to view page, page took too long to render, page is read-only.
- `U`—Undefined
- `A`—Authorization Error
- `R`—Redirect. Typically a 3xx HTTP code, possibly initiated by an Apex controller in a Visualforce page.
- `N`—Not Found. 404 error.

This field can have a blank value.

### RowCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of rows that were processed in the Asynchronous Report Run event.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time that the request took in milliseconds.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started. For example: `d7DEq/ANa7nNZZVD`.

### SortOrder

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The sort column and order that was used in the report.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URI of the page that’s receiving the request. For example: `/home/home.jsp`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of user license. Possible values are:

- CsnOnly—Users whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users.
- CspLitePortal—CSP Lite Portal license. Users whose access is limited because they’re organization customers and access the application through a customer portal or an Experience Cloud site.
- CustomerSuccess—Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal
- Guest—Users whose access is limited so that your customers can view and interact with your site without logging in.
- PowerCustomerSuccess—Power Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal. Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
- PowerPartner—Power Partner license. Users whose access is limited because they’re partners and typically access the application through a partner portal or site.
- SelfService—Users whose access is limited because they’re organization customers and access the application through a self-service portal.
- Standard—Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses, and admins for this org.

