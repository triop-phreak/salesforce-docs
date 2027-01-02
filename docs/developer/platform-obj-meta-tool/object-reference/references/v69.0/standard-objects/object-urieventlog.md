---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9031010d1dc2ad6a975c0b934c4b59e3158d20d815141f3b81555d26e401ecd4
title: UriEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-urieventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-urieventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fe13574bc55e8c4495209396115cde6bce8e256d1baa386faacc04666cc849b
products:
  - Salesforce Platform
---
# UriEventLog

URI events contain details about user interaction with the web browser UI.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”. For example: `96.43.144.26`.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DatabaseBlocks

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Indicates how much activity is occurring in the database.

### DatabaseCpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds to complete the request. Indicates the amount of activity taking place in the database layer during the request.

### DatabaseTotalTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in nanoseconds for a database round trip. Includes time spent in the JDBC driver, network to the database, and `DatabaseCpuTime`. Compare this field to `CpuTime` to determine whether performance issues are occurring in the database layer or in your own code.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring. For example: `GeJCsym5eyvtEK2I`.

### ReferrerUri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The referring URI of the page that’s receiving the request.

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

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time that the request took in milliseconds.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started. For example: `d7DEq/ANa7nNZZVD`.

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
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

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

