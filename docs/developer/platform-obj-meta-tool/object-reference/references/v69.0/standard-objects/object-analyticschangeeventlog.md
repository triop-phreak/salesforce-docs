---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b996749803a49c364467599ddb4557ef4b71effbf9b938006344d8c22c52b3f
title: AnalyticsChangeEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticschangeeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticschangeeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64f420192328cd67f8615bbbb05a08def658da304658cbe34246e1e999006b7e
products:
  - Salesforce Platform
---

# AnalyticsChangeEventLog

Analytics Change Event Logs represent route or page changes made in the CRM Analytics.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### AnalyticsMode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The location where the dashboard is displayed. In the Salesforce mobile app, embedded dashboards are logged as embedded first.

### AnalyticsSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of a particular session of CRM Analytics. Use this field to determine which log lines originated from a particular session.

### AnalyticsTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time when this log line was generated.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”. For example: `96.43.144.26`.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### IsMobile

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that the dashboard is displayed in mobile (true) or not (false).

### IsNew

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The field indicates that this action opens a new tab (`true`) or goes back to a previously opened tab (`false`).

The default value is `false`.
- **Default value:** false

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring. For example: `GeJCsym5eyvtEK2I`.

### PageContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the component hosting the main content of the page. For example: clients:cardsContainer.

### PageIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the CRM Analytics dashboard page.

### RecordIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Salesforce ID of the CRM Analytics object.

### ReopenCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If `IsNew` is `false`, the number of times that an existing page opens.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same` RequestIdentifier.` For example: 3nWgxWbDKWWDIk0FKfF5DV.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time that the request took in milliseconds.

### SavedViewIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the CRM Analytics dashboard saved view.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started. For example: `d7DEq/ANa7nNZZVD`.

### TabIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the particular Analytics tab in the user interface.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of Apex callout. For example: REST or AJAX.

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URI of the page that’s receiving the request. For example: `/home/home.jsp`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character Identifier of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

### ViewMode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The view mode for the CRM Analytics asset. Possible values include `view`

- `edit`
- `present`
- `JSON`
- `print`

