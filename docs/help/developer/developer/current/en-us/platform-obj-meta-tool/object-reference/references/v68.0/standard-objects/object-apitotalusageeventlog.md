---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77a2aeaf9f18f72cafc9fe79871891f89f7e93bc4aec0f71636c54e729bba1f1
title: ApiTotalUsageEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-apitotalusageeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apitotalusageeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f2b90f0069296415b1851ec563edc33b720e6fb1b27b046323a665a29282125
products:
  - Salesforce Platform
---
# ApiTotalUsageEventLog

API Total Usage Event Log contains details about Platform SOAP API, Platform REST API, and Bulk API requests.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ApiFamily

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API family. For example, REST, SOAP, or Bulk.

### ApiResource

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API method or resource. For example, `describeSObjects` for SOAP.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP, such as a login from AppExchange, is shown as “Salesforce.com IP”. For example: 96.43.144.26.

### ClientName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the client making the API request.

### ConnectedAppIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the connected app making the API request.

### HttpMethod

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The HTTP method. For example, `GET`.

### IsApiLimitCounted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether the request counted against the API limit (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### IsExternalApplicationSoapApiLogin

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Description:** The default value is `false`.
- **Default value:** false

### ObjectName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the object accessed by the API request.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same` RequestIdentifier.` For example: 3nWgxWbDKWWDIk0FKfF5DV.

### StatusCode

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The HTTP response status code for the request.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

