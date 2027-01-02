---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4058d344ef910435867c3e5a51e027812ffe69f9c11ffb3247d7211bbe3541e1
title: BulkApiRequestEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-bulkapirequesteventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-bulkapirequesteventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 173ad7671af9266d53aba48e04b6fd7e821b15b35b72fb8f77a76f56fad9fd1c
products:
  - Salesforce Platform
---

# BulkApiRequestEventLog

The Bulk API request event captures when Bulk API requests are received to create a job, update a job, create a batch, update a batch, and when a job completes.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ApiVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API version.

### BatchIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the Bulk API batch.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.

### ClientName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the client making the request.

### ConcurrencyMode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The concurrency mode selected by the user.

### ConnectedAppIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the connected app making a request.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### ErrorMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of entity that the Bulk API used.

### IsSuccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether the batch was successful.

### JobIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the Bulk API job

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The hash of the login id to allow click tracking across multiple transactions from login to action.

### OperationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of Bulk API operation.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### RequestPath

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The path of the request.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of time the request took, as measured by SFDC code.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The hash of the sid to allow click tracking across multiple transactions after login to action.

### StatusCode

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The HTTP Status code indicating whether the batch was successful.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp at which the log event was generated.

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** URI of the page receiving the request.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

