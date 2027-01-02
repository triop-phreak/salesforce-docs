---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 562f05842464801b1cf7e607d855102f0aaa2aec7108ae9a04add87502456056
title: LogoutEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-logouteventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-logouteventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8e6257204a346defc4951c8da57ce77aeb9d662683c00ee6e49c0f7dd1d310e
products:
  - Salesforce Platform
---
# LogoutEventLog

Contains details of user sessions ending or being revoked.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ApiType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of API request.

Possible values are:

- `D`—Apex Class
- `E`—SOAP Enterprise
- `M`—SOAP Metadata
- `P`—SOAP Partner
- `S`—SOAP Apex
- `T`—SOAP Tooling
- `f`—Feed
- `l`—Live Agent
- `p`—SOAP ClientSync

### ApiVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version of the API that’s being used.

For example: `36.0`.

### AppType

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The application type that was in use upon logging out.

### BrowserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The identifier string returned by the browser used at login.

Example values are:

- `Go-http-client/1.1`
- `Mozilla/5.0 (Macintosh; Intel Mac OS X 10.12; rv%3A50.0) Gecko/20100101 Firefox/50.0`
- `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.84 Safari/537.36`

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.

For example: `96.43.144.26`.

### ClientVersion

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The version of the client that was in use upon logging out.

### IsUserInitiatedLogout

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The value is 1 if the user intentionally logged out of the organization by clicking the Logout button. If the user’s session timed out due to inactivity or another implicit logout action, the value is 0.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

For example: `GeJCsym5eyvtEK2I`.

### PlatformType

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The code for the client platform. If a timeout caused the logout, this field is null.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### ResolutionType

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The screen resolution of the client. If a timeout caused the logout, this field is null.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### SessionLevel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The security level of the session that was used when logging out.

### SessionType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The session type that was used when logging out.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

For example: `20130715233322.670`.

When a customer logs out by using the **Logout** button, the `TIMESTAMP` field records the actual logout time. However, when a customer is logged out automatically, Salesforce detects the event by using a process that runs every 15 minutes. `TIMESTAMP` values can reflect a logout time up to 15 minutes later than the actual automatic logout time.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API.

For example: `00530000009M943`

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of user license of the user accessing Salesforce services through the UI or API.

