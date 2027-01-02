---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80987e87f0804b71df28bee1903f4a4c80aeca1cf459852e0083db9210a339f3
title: BlockedRedirectEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-blockedredirecteventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-blockedredirecteventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1154dd6470866ecaa3875c44e28e172a4e8d858bda616f59f8415410e1d9c0c2
products:
  - Salesforce Platform
---

# BlockedRedirectEventLog

Blocked Redirect events capture information about blocked redirections from Salesforce to untrusted and malformed URLs.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### BlockedUri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The full string of the target for the redirection.

### BlockedUriDomain

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If BLOCKED_URI is a URL, the domain for that URL. To allow future redirections to the BLOCKED_URI, BLOCKED_URI_DOMAIN is the value to add to [RedirectWhitelistUrl](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-redirectwhitelisturl.md).

### IsMalformedUrl

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this redirection was blocked because the target URL failed a syntax check or not.

The default value is `false`.
- **Default value:** false

### Origin

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The origin that caused the request to the BLOCKED_URI. For example, if a form on an Experience Cloud Visualforce site page redirects a user to an untrusted URL via the saveURL parameter, ORIGIN contains the base URL of that site.

### Referrer

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The absolute or partial address from which the request to the BLOCKED_URI came. The `Referrer-Policy HTTP` Header of the request determines how much of the URL is shared.

### RemoteAddress

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Remote IP address of the client making the request.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

