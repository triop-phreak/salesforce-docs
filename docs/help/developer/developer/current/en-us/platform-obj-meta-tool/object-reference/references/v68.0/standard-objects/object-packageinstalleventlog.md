---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f38a5ed21b1a6c15961a398b7bfd8adb1728ed68e7d6ed65e12eb9888c9246f5
title: PackageInstallEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-packageinstalleventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-packageinstalleventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67f6bc08f339d46f83bcc19464f93ce38b47da01f6bddf87ee9c369453342090
products:
  - Salesforce Platform
---
# PackageInstallEventLog

PackageInstallEventLog stores details about package installation in the organization.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.

For example: `96.43.144.26`.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### ErrorType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A general categorization of any error that’s encountered.

### IsManaged

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** True if the operation is performed on a managed package.

The default value is `false`.
- **Default value:** false

### IsPush

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** True if the package was installed as a result of a push upgrade.

The default value is `false`.
- **Default value:** false

### IsReleased

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** True if the operation is performed on a released package.

The default value is `false`.
- **Default value:** false

### IsSuccessful

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** True if the package was successfully installed.

The default value is `false`.
- **Default value:** false

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

For example: `GeJCsym5eyvtEK2I`.

### OperationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of package operation.

### PackageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the package that’s being installed.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.

For example: `3nWgxWbDKWWDIk0FKfF5DV`.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time that the request took in milliseconds.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

For example: `d7DEq/ANa7nNZZVD`.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

For example: `20130715233322.670`.

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URI of the page that’s receiving the request.

For example: `/home/home.jsp`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 18-character ID of the user who’s using Salesforce services through the UI or the API.

For example: `00530000009M943YAS`

