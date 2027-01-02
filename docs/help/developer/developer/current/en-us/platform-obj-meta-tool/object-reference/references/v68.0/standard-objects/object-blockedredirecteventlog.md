---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cd4bc2fe49255e89fe5ab1e822513f32d1162415a92cdbd9ad54879dabe2586
title: BlockedRedirectEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-blockedredirecteventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-blockedredirecteventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1be4b4abc9469b41e9ea58a18804ce5f5a4ec1a2268761903ccd86ce8c2d66f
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

