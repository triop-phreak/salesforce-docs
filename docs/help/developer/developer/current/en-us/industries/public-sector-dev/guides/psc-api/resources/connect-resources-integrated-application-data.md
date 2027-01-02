---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 057e0a1b9ddd2bbdde38e08a586c38d2a48daf9b0296094f68a68f9d65b1b71e
title: Integrated Application Data (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-integrated-application-data.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-integrated-application-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dd59cdd3abe21c5db0a20066bfdfeb8c9e05d2a52a7aba2d350a580acbdf294
products:
  - Public Sector
---

# Integrated Application Data (POST)

Manages application data by creating, updating, or deleting records using the Context Service as the persistence strategy.

## Resource


```nolang
/connect/integrated-application/application-data
```

## Available Version

68.0

## HTTP Methods

POST

**See Also**  


-   [Integrated Application Data Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-integrated-application-data-input.md)

-   [Integrated Application Data](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-integrated-application-data-output.md)

## Request Body for POST

[Integrated Application Data Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-integrated-application-data-input.md)

The single POST endpoint routes to one of four operations, based on which fields are present in the request.

### Properties

|`hydrationRecordId`|`applicationData`|Operation|
|-------------------|-----------------|---------|
|Absent|Present|CREATE—creates an application tree and returns the full tree with the assigned Salesforce IDs.|
|Present|Absent|READ—hydrates and returns the existing tree.|
|Present|Present, with no `_delete` markers|UPDATE or CREATE—updates changed nodes and creates nodes without an ID in one atomic call.|
|Present|Present, with `_delete` markers|DELETE—soft-deletes the marked nodes, and can be combined with updates and creates in the same call.|

**note:** -   Send `DATETIME` field values with milliseconds (for example, `2026-02-01T06:30:00.000Z`) or as a date (`yyyy-MM-dd`). A `DATETIME` value without milliseconds is set to null when the record is created.
-   On update and delete, include the `id` field on the root `ApplicationForm` node. If `id` is missing when `hydrationRecordId` is present, new child records and all `_delete` markers in the payload are dropped.
-   Deletion is explicit for each node. Mark every node to delete with `"_delete": true`. If you mark a parent node but don't mark its RESTRICT-constraint child records in the same request, the call fails with HTTP status code 409 and the error code `DELETE_NOT_ALLOWED`, and all changes are rolled back.
-   Deletion is soft. Deleted records go to the Recycle Bin and are recoverable for about 15 days. Hard delete isn't supported.

## Response Body for POST

[Integrated Application Data](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-integrated-application-data-output.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`integratedApplicationDataInputRepresentation`|Object| | |68.0|

