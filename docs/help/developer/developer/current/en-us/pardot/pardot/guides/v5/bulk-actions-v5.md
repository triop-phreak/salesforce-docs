---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e07486117b108888d1112d10c9aa1c789835e7ab21a9291b16afb50ae2d94fec
title: Bulk Actions API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/bulk-actions-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/bulk-actions-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3308836297bdae9e60dbee4edb1fb3dbedc10e8f355ceee33d945afbe30b02bc
products:
  - Marketing Cloud Account Engagement
---
# Bulk Actions API

The Bulk Actions API provides a way to initiate multi-select table actions in Account Engagement for asynchronous bulk processing of records of a given object type such as bulk deleting prospects. It also provides a way to monitor and manage multi-select table actions initiated from the Account Engagement Bulk Actions API.

## Bulk Actions API Overview

### What You Can Do With The Bulk Actions API

The Bulk Actions API lets you perform operations on records of a common object type in bulk by providing a CSV file containing the ID of the records. The following bulk actions are supported.

- bulk delete prospects by ID
- permanently delete prospects from the recycle bin

### User Permissions Required For Bulk Actions

- **General**
  - **Bulk action owner** (i.e. the user that originally created the bulk action request) - Retains **View** and **Edit** ability for performing Read, Query, Pause, Resume, and Cancel operations on their bulk actions as long as the user still retains the same abilities that were originally required to Create the bulk action.
  - **Admin > Table Actions > View ability** - Required to view bulk actions created by other users. Applies to all operations.
  - **Admin > Table Actions > Edit ability** - Required to edit bulk actions created by other users. Applies to Pause, Resume, and Cancel operations.
- **Object-specific** - User permissions required to Create bulk actions depend on the object and requested action.
  - Prospect
    - any action
      - **Prospect > Prospects > View prospects not assigned to self ability** is required to perform bulk actions on prospects that aren’t assigned to the API user. Note that the Create operation doesn’t validate whether the prospects identified in the CSV are assigned to that user. This validation is done asynchronously as part of the bulk action processing. If the API user doesn’t have this ability, then any prospects that aren’t assigned to the API user will be skipped during bulk action processing and the expected final status of the bulk action will be:
        - Complete with non-zero errorCount. The error report will identify which prospects were skipped due to API user not having the required ability to view the prospect.
    - `delete` action requires **Prospect > Prospects > Delete ability**
    - `permanentdelete` action requires **Prospect > Prospects > Delete Permanently from the Recycle Bin ability**

### Limits

- **Object ID limit per request** - A maximum of 100,000 object IDs may be specified per bulk action [Create](#create) request.
- **Max file size per request** - The CSV file size for a Create request must be smaller than 10 MB.
- **Concurrency limit** - A maximum of 50 bulk actions whose `origin` is `API` may be “Waiting”, “Paused”, or “Processing” per account per [BulkAction](#bulkaction) type at any given time. Attempting to create additional bulk actions for the account beyond this limit will result in the request being rejected with HTTP Status 429 (Too Many Requests) and Error Code 66.

### Expiration

- A bulk action resource automatically expires 7 days after transitioning to a final status (“Complete”, “Cancelled”, or “Failed”). The bulk action ID will no longer be readable or queryable via the API after it’s expired.
- Paused bulk actions will be automatically cancelled by the system after 7 days.

### Pause And Resume

- Bulk actions that haven’t yet transitioned to a final status may be explicitly paused via the [Pause](#pause) operation. A bulk action that’s been paused for more than 7 days could be automatically Cancelled by the system.
- Bulk actions that are “Paused” can be resumed for processing via [Resume](#resume) operation.

### Cancellation

- Bulk actions that haven’t yet transitioned to a final status can be explicitly Cancelled via the [Cancel](#cancel) operation.
- Record updates that have already been applied by the bulk action before it was cancelled aren’t rolled back.

### Optional Email Notifications

- If the API user specifies true for the `sendSystemEmail` option when creating the bulk action, then the system sends an email to that user when the bulk action has been completed.

### Errors

#### API Error Responses

- API [error responses](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html#error-responses) follow the same general conventions as Account Engagement v5 API.

#### Error Report

- The Bulk Action API provides an endpoint for downloading an error report after the bulk action has transitioned to a final status. The error report is a CSV file with error details for any rows that the system failed to apply the requested bulk action due to errors.
- This report has same [Expiration](#expiration) as the bulk action.
- Unprocessed records that weren’t processed due to cancellation aren’t included in the error report and aren’t reflected in the errorCount.
- Here are the bulk action errors that may appear in this report.

| Error Type                        | Definition                                                                                                                                          |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Not found                         | The specified ID does not match an existing [object](#object) record.                                                                               |
| Not authorized                    | The prospect isn’t assigned to the user performing the bulk action, and the user doesn't have the `View Prospects Not Assigned to Self` permission. |
| Not actionable out of recycle bin | The requested bulk action only operates on [object](#object) records in the recycle bin.                                                            |

## Getting Started

### Bulk Action Endpoints

| Operation             | Verb  | URI Path                         | Inputs                                            | Description                                                                                                                                                                                                                                                 |
| --------------------- | ----- | -------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Create                | POST  | /api/v5/bulk-actions             | object, action, status, CSV file, selected fields | Create a bulk action job. Generates ID.                                                                                                                                                                                                                     |
| Read                  | GET   | /api/v5/bulk-actions/{id}        | selected fields in query string                   | Read status of a bulk action job.                                                                                                                                                                                                                           |
| Query                 | GET   | /api/v5/bulk-actions             | selected fields, sort order, filters              | Query bulk action jobs.                                                                                                                                                                                                                                     |
| Pause                 | PATCH | /api/v5/bulk-actions/{id}        | "status": "Paused"                                | Pause processing of a bulk action job.                                                                                                                                                                                                                      |
| Resume                | PATCH | /api/v5/bulk-actions/{id}        | "status": "Ready"                                 | Resume processing of a bulk action job.                                                                                                                                                                                                                     |
| Cancel                | PATCH | /api/v5/bulk-actions/{id}        | "status": "Cancelled"                             | Cancel a bulk action job.                                                                                                                                                                                                                                   |
| Download Error Report | GET   | /api/v5/bulk-actions/{id}/errors | id                                                | Download report of records that a completed bulk action job failed to successfully process due to errors.<ul><li>See [Import v5 API](https://developer.salesforce.com/docs/marketing/pardot/guide/import-v5.html#download-errors) as a reference.</li></ul> |

### Fields

#### Required Editable Fields

The following fields must be specified for the [Create](#create) operation.

| Field      | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| object     | String | Identifies the object type that the bulk action has been created to process. See [Object](#object). This field is not editable after creation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| bulkAction | String | Specifies the action to be performed when processing records in the bulk action. See [BulkAction](#bulkaction). This field is not editable after creation.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| status     | String | The status of the bulk action. This field must be specified for the [Create](#create), [Pause](#pause), [Resume](#resume), and [Cancel](#cancel) operations. See [Status](#status). The API user specifies initial status of "Ready" or "Paused" when creating the bulk action. After creation, the API user may pause or cancel a bulk action that hasn’t yet entered a final status by changing the status to "Paused" or "Cancelled" respectively. The API user may resume a paused bulk action by changing the status to "Ready". All other status changes are exclusively managed by the Account Engagement system. |

#### Optional Editable Fields

| Field           | Type    | Description                                                                                                                                                                                                                                                                                                                  |
| --------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| sendSystemEmail | Boolean | Specify true for this write-only field to opt-in to receiving a system email notifying the API user when the bulk action job is Complete, Cancelled, or Failed. This field may optionally be specified for the [Create](#create) operation. This field isn't editable after creation. Default value for this field is false. |

#### Read-Only Fields

| Field           | Type     | Description                                                                                                                                                                                                                              |
| --------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| id              | Integer  | Identifies the bulk action.                                                                                                                                                                                                              |
| fileName        | String   | For bulk actions whose origin is "API", this identifies the filename of the uploaded `file` part of the multipart request body of the [Create](#create) request.                                                                         |
| origin          | String   | Identifies whether the bulk action was initiated from "API" origin. [Origin](#origin).                                                                                                                                                   |
| count           | Integer  | Total number of items originally queued for processing as part of this bulk action.                                                                                                                                                      |
| percentComplete | Integer  | Estimated progress of the bulk action as a percentage. This doesn't necessarily convey the actual percentage of objects that have been processed. **Not available in Query.**                                                            |
| createdAt       | DateTime | The date and time the bulk action is created in the timezone of the user making the request.                                                                                                                                             |
| updatedAt       | DateTime | The date and time that the bulk action was last updated (e.g. due to status change or percentComplete change).                                                                                                                           |
| createdById     | Integer  | Identifies the user who created the bulk action.                                                                                                                                                                                         |
| createdBy       | User     | User object representing the user who created the bulk action. This is also the user that is notified by email when the bulk action is complete.                                                                                         |
| updatedById     | Integer  | Identifies the user who last updated the bulk action.                                                                                                                                                                                    |
| updatedBy       | User     | User object representing the user who last updated the bulk action.                                                                                                                                                                      |
| errorCount      | Integer  | The number of records that failed to process due to errors after exhausting all retries. This corresponds to the number of records reported in the [Error Report](#error-report). Only populated after bulk action is in a final status. |
| errorsRef       | String   | The URL to download the [Error Report](#error-report). Only populated after the bulk action is in a final status. **Not available in Query.**                                                                                            |
| processedCount  | Integer  | The number of records that have been successfully processed including no-ops. Only populated after bulk action is in a final status.                                                                                                     |

## Create

```
POST /api/v5/bulk-actions
```

Creates a bulk action. A bulk action create POST request is submitted as a **multipart request** with an attached CSV file as described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html#create-using-post).

### POST for Create

#### **Params for Create**

| URL element | Required | Description                                                                                                                          |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `fields`    |          | The value for `fields` is a comma-separated enumeration of the fields to be returned. If no fields are input, only `id` is returned. |

Note that the standard v5 API `deleted` parameter is not supported for this resource.

#### **Body for Create Bulk Action**

The `Content-Type` of the request body is `multipart/form-data` with two parts, the `input` part specifies the requested bulk action to perform and the `file` part is a CSV file identifying the records to be processed by the bulk action.

- The `input` part is expected to be JSON object containing the following fields.
  - `object` field is **required** for specifying the object type to be processed by the bulk action. See [Object](#object).
  - `bulkAction` field is **required** for specifying the type of action to perform on each record in the bulk action See [BulkAction](#bulkaction).
  - `status` field is **required** and must be set to “Ready” or “Paused”.
- The `file` part is expected to be a CSV file formatted as follows identifying the records to be processed by the bulk action. This is a **required** input.
  - single column of data.
  - first row is header value “id” or “matchId”. Both refer to the ID field of the object and are semantically equivalent.
  - each subsequent row of data is an integer ID identifying a record of the target “object” type specified in the request body fields that the caller wants to be processed by the bulk action.
- See [Limits](#limits) for limits on the number of IDs that may be processed per bulk action.
- Order of processing is not guaranteed.

#### **Example of CSV file**

```
id
10
20
30
```

#### **Example multipart request with attached CSV file**

```
POST /api/v5/bulk-actions?fields=id,status,createdBy.id HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: multipart/form-data; boundary=----boundary-marker

----boundary-marker
Content-Disposition: form-data; name="file"; filename="prospect_ids_to_delete.csv"

<file-data>
----boundary-marker
Content-Disposition: form-data; name="input"

{
    "object": "prospect",
    "bulkAction": "delete",
    "status": "ready"
}
----boundary-marker
```

#### **Example success response**

The fields in the response body and `Location` header are the same as the fields specified on the example request.

```
HTTP/1.1 201 Created
Content-Type: application/json
Location: https://pi.pardot.com/api/v5/bulk-actions/101?fields=id,status,createdBy.id

{
    "id": 101,
    "status": "waiting",
    "createdBy": {
        "id": 457
    }
}
```

### Errors for Create

- **HTTP Status 400 Bad Request**
  - Error Code 153 - Missing required property.
  - Error Code 154 - Invalid property.
  - Error Code 159 - The file is not in a valid CSV format.
  - Error Code 162 - No file was specified or uploaded.
  - Error Code 63 - Too many IDs specified.
  - Error Code 49 - This API user lacks sufficient permissions for the requested operation.
- **HTTP Status 429 Too Many Requests**
  - Error Code 66 - You have exceeded your concurrent request limit.
  - Error Code 67 - You have reached or exceeded the limit of how many of this type of object you may have.
  - Error Code 122 - Daily API rate limit met.
- Error codes: See [Error Codes & Messages](https://developer.salesforce.com/docs/marketing/pardot/guide/error-codes.html).

## Read

```
GET /api/v5/bulk-actions/{id}
```

Retrieves a bulk action resource by its ID. A `404 Not Found` response will be returned if the given ID doesn’t exist or has already expired.

### GET for Read

#### Params for Read

| URL element | Required | Description                                                                           |
| ----------- | -------- | ------------------------------------------------------------------------------------- |
| `fields`    | X        | The value for `fields` is a comma-separated enumeration of the fields to be returned. |
| `id`        | X        | The id of the bulk action.                                                            |

**Example request**

```
GET /api/v5/bulk-actions/101?fields=id,object,bulkAction,status,origin,count,percentComplete,updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

**Example response**

```
HTTP/1.1 200 OK
Content-Type: application-json
{
    "id": 101,
    "object": "prospect",
    "bulkAction": "delete",
    "status": "processing",
    "origin": "api",
    "count": 100000,
    "percentComplete": 23,
    "updatedAt": "2022-03-01T10:54:36-08:00"
}
```

### Errors for Read

- Status code: 4xx
- Error codes: See [Error Codes & Messages](https://developer.salesforce.com/docs/marketing/pardot/guide/error-codes.html).

## Query

```
GET /api/v5/bulk-actions
```

Retrieves a collection of bulk actions based on a given set of filter criteria following the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html#query-using-get). Up to 3 distinct filters can be specified.

### Get for Query

#### Params for Query

| URL element | Required | Description                                                                           |
| ----------- | -------- | ------------------------------------------------------------------------------------- |
| `fields`    | X        | The value for `fields` is a comma-separated enumeration of the fields to be returned. |

#### Query Filters and Sorting

| Field        | Type                           | Filter or Value                                                                                                                                                                                                                                                                       |
| ------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`         | number                         | <ul><li>idGreaterThan</li><li>idGreaterThanOrEqualTo</li><li>idLessThan</li><li>idLessThanOrEqualTo</li></ul>                                                                                                                                                                         |
| `createdAt`  | date 2019-09-07T15:50:00-04:00 | <ul><li>createdAtAfter</li><li>createdAtAfterOrEqualTo</li><li>createdAtBefore</li><li>createdAtBeforeOrEqualTo</li></ul>                                                                                                                                                             |
| `updatedAt`  | date 2019-09-07T15:50:00-04:00 | <ul><li>updatedAtAfter<</li><li>updatedAtAfterOrEqualTo</li><li>updatedAtBefore</li><li>updatedAtBeforeOrEqualTo</li></ul>                                                                                                                                                            |
| `bulkAction` | string                         | Filter results by action. See [BulkAction](#bulkaction) for range of values. **COMPATIBILITY CONSIDERATION**: Support for additional actions may be added. If your queries are not designed to handle this, then it is highly recommended to use this filter option for your queries. |
| `object`     | string                         | Filter results by object. See [Object](#object) for range of values. **COMPATIBILITY CONSIDERATION**: Support for additional objects may be added. If your queries are not designed to handle this, then it is highly recommended to use this filter option for your queries.         |
| `origin`     | string                         | Filter results by origin. See [Origin](#origin) for range of values. **COMPATIBILITY CONSIDERATION**: Support for additional origins may be added. If your queries are not designed to handle this, then it is highly recommended to use this filter option for your queries.         |
| `status`     | string                         | <ul><li>Waiting</li><li>Processing</li><li>Paused</li><li>Complete</li><li>Failed</li><li>Cancelling</li><li>Cancelled</li></ul>                                                                                                                                                      |
| `orderBy`    | string                         | <ul><li>id</li><li>createdAt</li><li>updatedAt</li><li>An optional direction qualifier, "ASC" or "DESC", can be specified to control the direction of the sort (e.g. "createdAt DESC"). Default sort order is "id ASC".</li></ul>                                                     |

#### **Example Request**

```
GET /api/v5/bulk-actions?fields=id,status,origin&orderBy=id&object=Prospect
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

#### **Example Response**

```
HTTP/1.1 200 OK
Content-Type: application-json
{
    "values": [
        {
            "id": 101,
            "status": "complete",
            "origin": "api"
        },
        {
            "id": 102,
            "status": "processing",
            "origin": "api"
        }
    ]
}
```

### Errors for Query

- Status code: 4xx
- Error codes: See [Error Codes & Messages](https://developer.salesforce.com/docs/marketing/pardot/guide/error-codes.html).

## Pause

```
PATCH /api/v5/bulk-actions/{id}
```

Pauses a bulk action given its ID. This request is only valid for bulk actions that haven’t already transitioned to a final status or Cancelling status. Pausing a bulk action that’s already in Paused status has no effect. Attempting to pause a bulk action that’s already in a final status will result in an error response.

### PATCH for Pause

#### Params for Pause

| URL element | Required | Description                                                                                                                          |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `fields`    |          | The value for `fields` is a comma-separated enumeration of the fields to be returned. If no fields are input, only `id` is returned. |
| `id`        | X        | The ID of the bulk action.                                                                                                           |

#### **Example Request**

```
PATCH /api/v5/bulk-actions/101?fields=id,object,bulkAction,status,updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>
{
    "status": “paused”
}
```

#### **Example Response**

```
HTTP/1.1 200 OK
Content-Type: application-json
{
    "id": 101,
    "object": "prospect",
    "bulkAction": "delete",
    "status": "paused",
    "updatedAt": "2022-03-01T10:54:36-08:00"
}
```

### **Errors for Pause**

- **HTTP 400 Bad Request** - Invalid input parameters.
  - Error Code 51 - Invalid Parameter. Only status can be set.
- **HTTP 404 Not Found** - The specified ID doesn’t exist.
- **HTTP 405 Method Not Allowed** - The pause operation cannot be performed because the bulk action has already transitioned to a final status or Cancelling status. See [Status](#status).
- Error codes: See [Error Codes & Messages](https://developer.salesforce.com/docs/marketing/pardot/guide/error-codes.html).

## Resume

```
PATCH /api/v5/bulk-actions/{id}
```

Resume a paused bulk action given its ID. This request only has an effect on bulk actions that are in Paused status. Attempting to resume a bulk action that’s Waiting or Processing has no effect. Attempting to resume a bulk action that’s already in a final or cancelling status will result in an error response. When servicing a request to resume a bulk action, the system will automatically transition the status of the bulk action to Waiting, Processing, or a final status if there is no further processing to be done.

### PATCH for Resume

#### Params for Resume

| URL element | Required | Description                                                                                                                          |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `fields`    |          | The value for `fields` is a comma-separated enumeration of the fields to be returned. If no fields are input, only `id` is returned. |
| `id`        | X        | The ID of the bulk action.                                                                                                           |

#### **Example Request**

```
PATCH /api/v5/bulk-actions/101?fields=id,object,bulkAction,status,updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>
{
 "status": "ready"
}
```

#### **Example Response**

```
HTTP/1.1 200 OK
Content-Type: application-json
{
    "id": 101,
    "object": "prospect",
    "bulkAction": "delete",
    "status": "processing",
    "updatedAt": "2022-03-01T10:54:36-08:00"
}
```

### **Errors for Resume**

- **HTTP 400 Bad Request** - Invalid input parameters.
  - Error Code 51 - Invalid Parameter. Only status can be set.
- **HTTP 404 Not Found** - The specified ID doesn’t exist.
- **HTTP 405 Method Not Allowed** - The resume operation cannot be performed because the bulk action has already transitioned to a final status or Cancelling status. See [Status](#status).
- Error codes: See [Error Codes & Messages](https://developer.salesforce.com/docs/marketing/pardot/guide/error-codes.html).

## Cancel

```
PATCH /api/v5/bulk-actions/{id}
```

Cancels a bulk action given its ID. This request is only valid for bulk actions that have not already transitioned to a final status. Attempting to resume a bulk action that is Cancelling or Cancelled has no effect. Attempting to cancel a bulk action that is already in a final status will result in an error response. Cancellation requests may be processed asynchronously in which case the status will temporarily transition to Cancelling status before eventually entering final status of Cancelled.

### PATCH for Cancel

#### Params for Cancel

| URL element | Required | Description                                                                                                                          |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `fields`    |          | The value for `fields` is a comma-separated enumeration of the fields to be returned. If no fields are input, only `id` is returned. |
| `id`        | X        | The ID of the bulk action.                                                                                                           |

#### **Example Request**

```
PATCH /api/v5/bulk-actions/101?fields=id,object,bulkAction,status,updatedAt
Host: pi.pardot.com
Authorization: Bearer <access-token>
{
    "status": “cancelled”
}
```

#### Example Response (intermediate transition to Cancelling status because cancellation processing is asynchronous)

```
HTTP/1.1 200 OK
Content-Type: application-json
{
    "id": 101,
    "object": "prospect",
    "bulkAction": "delete",
    "status": "cancelling",
    "updatedAt": "2022-03-01T10:54:36-08:00"
}
```

#### **Example Response (entered final status synchronously)**

```
HTTP/1.1 200 OK
Content-Type: application-json
{
    "id": 101,
    "object": "prospect",
    "bulkAction": "delete",
    "status": "cancelled",
    "updatedAt": "2022-03-01T10:54:36-08:00",
    "errorCount": 3,
    "errorsRef": "https://pi.pardot.com/api/v5/bulk-actions/101/errors"
}
```

### **Errors for Cancel**

- **HTTP 400 Bad Request** - invalid input parameters.
  - Error Code 51 - Invalid Parameter. Only status can be set.
- **HTTP 404 Not Found** - The specified ID doesn’t exist.
- **HTTP 405 Method Not Allowed** - The cancel operation cannot be performed because the bulk action has already transitioned to a final status. See [Status](#status).
- Error codes: See [Error Codes & Messages](https://developer.salesforce.com/docs/marketing/pardot/guide/error-codes.html).

## Download Errors

```
GET /api/v5/bulk-actions/{id}/errors
```

Download errors associated with the specified bulk action (after it’s complete).

### GET for Download Errors

#### Params for Download Errors

| URL element | Required | Description                |
| ----------- | -------- | -------------------------- |
| `id`        | X        | The ID of the bulk action. |

#### **Example Request**

```
GET /api/v5/bulk-actions/101/errors
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

#### Example Response

```
id,Error Type
115,"Not authorized"
116,"Not found"
```

#### Success

CSV data with error info for any rows that the bulk action failed to process due to an error. No data is returned if there were no errors. For error types and descriptions, see [Error Report](#error-report).

#### **Errors**

- **HTTP Status 204 No error**
- **HTTP Status 400 Bad Request**
  - Error Code 109 - The requested record was not found.
    - Note: This will be returned if the bulk action isn’t finished processing.
- **HTTP Status 404 Not Found**
  - Error Code 109 - The requested record was not found.
    - Note: This will be returned if the given ID doesn’t exist or has already expired.
- **HTTP Status 429 Too Many Requests**
  - Error Code 122 - Daily API rate limit met.
- See [Error Codes & Messages](https://developer.salesforce.com/docs/marketing/pardot/guide/error-codes.html).

## Enums

### Object

- `Prospect`

### BulkAction

- `delete`: Move records of the specified object type to the recycle bin.
- `permanentdelete`: Permanently delete records of the specified object type from the recycle bin (i.e. hard delete).

### Status

- `Ready`: The caller specifies this status to indicate that the bulk action is ready to be processed. This is relevant to Create and Resume operations.
- `Waiting`: The bulk action is waiting to be processed.
- `Processing`: A server has started processing the bulk action. Processing may not be continuous. Processing may be throttled and/or stalled at times to relinquish system resources for servicing other functions of the customer’s Account Engagement business unit or to protect availability of the Account Engagement service. The system may temporarily transition a bulk action back to `Waiting` status in such cases.
- `Paused`: The bulk action has been paused by an authorized user. A bulk action that’s been paused for more than 7 days will be automatically cancelled by the system.
- `Complete`: The bulk action is complete and results are ready to be consumed. Any records that failed to process successfully due to errors are available in the error report. The `errorCount` and `errorsRef` fields are available for Read. **This is a final status.**
- `Failed`: The bulk action encountered an unrecoverable system error and can’t complete normally. The error report may not be available for download or may be incomplete for Failed bulk action. **This is a final status.**
- `Cancelling`: The system is in the process of cancelling the bulk action job and preparing the results in response to user request to cancel the bulk action. The status will transition to Cancelled after the bulk action results are ready to be consumed. Pause and Resume operations aren’t supported for bulk actions with this status.
- `Cancelled`: The bulk action’s been Cancelled by an authorized user and can’t be restarted. Record updates that were already processed aren’t rolled back. Any records that failed to process successfully due to errors prior to cancellation are available in the error report. The `errorCount` and `errorsRef` fields are available for Read. **This is a final status.**

### Origin

- `API`: The bulk action was requested by the customer from the Account Engagement API.
