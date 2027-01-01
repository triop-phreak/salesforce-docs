---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d60a1b28058f66c17204145ab7ab810b83f042147ea322594ed78ba9228d8ee9
title: Engagement Studio Program Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/engagement-studio-program-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/engagement-studio-program-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34b010dd185a33ee0632b16b67ab2c611ea92e20926b3015daf9be5ac356dbf1
products:
  - Marketing Cloud Account Engagement
---
# Engagement Studio Program Object

The Engagement Studio Program API provides a programmatic way to copy Engagement Studio Programs across different Orgs and Business Units. It uses Account Engagement's existing API structures, patterns, and terminology.

The API access to the Engagement Studio Program object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Copying Engagement Studio Programs

New Engagement Studio Programs created using the [Create with File](#create-with-file) endpoint are created in the `draft` state. Though they are eligible for editing in the UI, individual program nodes cannot be edited via API. If a caller wants to make changes, changes must be made in the UI and a new structure file must be downloaded using the [Download Program Structure](#download-program-structure) endpoint.

When copying an Engagement Studio Program from a source business unit with custom configurations (such as Scoring Categories, External Activities, Email Templates, etc.) to a target business unit that doesn't have the same custom configurations, it is possible to create an invalid Engagement Studio Program. In this scenario, the Engagement Studio UI is used to detect and remove the invalid nodes. Pressing the `Start` button in the UI runs validations that catch and highlight invalid nodes. To successfully run the program, the user must manually edit or replace the invalid nodes with valid ones.

When copying an Engagement Studio Program with `Actions` and/or `Rules` that reference [Custom Fields](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-field-v5.md), the Engagement Studio Program API accurately assigns a matching [Custom Field](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-field-v5.md) with the same `fieldId` and `type` from the target BU. If no match is found, the field is left blank for the user to select.

**note:** Failing nodes are highlighted during start validations.

## Supported Operations

| **Operation**              | **HTTP Verb** | **URL Format**                                                                                    | **Ability Requirements**                                         |
| -------------------------- | ------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Read                       | `GET`         | `https://pi.pardot.com/api/v5/objects/engagement-studio-programs/<id>?<params>`                   | Marketing > Engagement Studio > Engagement Program > View        |
| Query                      | `GET`         | `https://pi.pardot.com/api/v5/objects/engagement-studio-programs?<params>`                        | Marketing > Engagement Studio > Engagement Program > View        |
| Download Program Structure | `GET`         | `https://pi.pardot.com/api/v5/objects/engagement-studio-programs/<id>/download-program-structure` | Marketing > Engagement Studio > Engagement Program > View        |
| Create with File           | `POST`        | `https://pi.pardot.com/api/v5/objects/engagement-studio-programs?<params>`                        | Marketing > Engagement Studio > Engagement Program > Create/Edit |

## Fields

### Required Editable Fields

| **Field** | **Type** | **Description**                                              |
| --------- | -------- | ------------------------------------------------------------ |
| `name`    | String   | Name of the object for identification in Account Engagement. |

### Optional Editable Fields

| **Field**  | **Type** | **Description**                                                                                                 |
| ---------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| `folderId` | Integer  | ID of the folder containing this object. Uses the asset type's uncategorized folder if not specified on create. |

### Read-Only Fields

| **Field**                | **Type**                                                                    | **Description**                                                                                              |
| ------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `id`                     | Integer                                                                     | ID of the object.                                                                                            |
| `status`                 | Enum                                                                        | The status of the program. See [Engagement Studio Program State Enum](#engagement-studio-program-state).     |
| `isDeleted`              | Boolean                                                                     | True if the object is in the recycle bin in Account Engagement.                                              |
| `salesforceId`           | String                                                                      | SalesforceID of the object.                                                                                  |
| `description`            | String                                                                      | Description of the object.                                                                                   |
| `businessHours`          | [Business Hours Representation](#business-hours-fields)                     | Map representation of the program's business hours.                                                          |
| `prospectsMultipleEntry` | [Prospects Multiple Entry Representation](#prospects-multiple-entry-fields) | Map representation of the program's prospects' multiple entry options.                                       |
| `schedule`               | [Schedule Representation](#schedule-fields)                                 | Map representation of the program's schedule.                                                                |
| `scheduleCreatedById`    | Integer                                                                     | ID of the user who created the program's schedule.                                                           |
| `scheduleCreatedBy`      | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                                                        | User object representing the user who created the program's schedule. See documentation for User for fields. |
| `recipientListIds`       | Array                                                                       | Array containing the program's Recipient List IDs.                                                           |
| `suppressionListIds`     | Array                                                                       | Array containing the program's Suppression List IDs.                                                         |
| `createdAt`              | DateTime                                                                    | Creation time of the object.                                                                                 |
| `updatedAt`              | DateTime                                                                    | Last update time of the object.                                                                              |
| `createdById`            | Integer                                                                     | ID of the user who created this object.                                                                      |
| `updatedById`            | Integer                                                                     | ID of the user who last updated this object.                                                                 |
| `createdBy`              | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                                                        | User object representing the user who created this object. See documentation for User for fields.            |
| `updatedBy`              | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)                                                        | User object representing the user who last updated this object. See documentation for User for fields.       |

### Business Hours Fields

| **Field Name** | **Data Type** | **Description**                                                                                                       |
| -------------- | ------------- | --------------------------------------------------------------------------------------------------------------------- |
| `days`         | Array         | Array containing the business days of the week.                                                                       |
| `startTime`    | Time          | The start time of the business day.                                                                                   |
| `endTime`      | Time          | The end time of the business day.                                                                                     |
| `timezone`     | String        | The timezone of the business hours. See list of all possible [timezones](https://www.php.net/manual/en/timezones.php) |

### Prospects Multiple Entry Fields

| **Field Name**          | **Data Type** | **Description**                                                                                              |
| ----------------------- | ------------- | ------------------------------------------------------------------------------------------------------------ |
| `minimumDurationInDays` | Integer       | The minimum amount of days before a prospect can reenter the program                                         |
| `maximumEntries`        | Integer       | The maximum amount of times a prospect can reenter the program. Unlimited entries are represented as `null`. |

### Schedule Fields

| **Field Name** | **Data Type** | **Description**                                                                                                                                                                                                                      |
| -------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `createdAt`    | DateTime      | Creation time of the program schedule.                                                                                                                                                                                               |
| `startOn`      | DateTime      | Start time of the program schedule. If the program was started with the `Now` option `startOn` reflects the time the program started. If the program was started at some date in the future `startOn` reflects the user's selection. |
| `stopOn`       | DateTime      | Stop time of the program schedule. A `null` value in this field represents the `Never` stop option.                                                                                                                                  |

## Read

Retrieving a collection of Engagement Studio Programs follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```text
GET /api/v5/objects/engagement-studio-programs/50?fields=id,name,status,businessHours,prospectsMultipleEntry,schedule
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```text
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
{
  "values": [
    {
      "id": 50,
      "businessHours": {
        "days": ["Mon", "Wed", "Fri"],
        "endTime": "16:00:00",
        "startTime": "09:00:00",
        "timezone": "America/New_York"
      },
      "name": "ES Program 2",
      "prospectsMultipleEntry": {
        "minimumDurationInDays": 5,
        "maximumEntries": 3
      },
      "schedule": {
        "createdAt": "2024-02-12T10:13:40-08:00",
        "startOn": "2024-02-13T11:15:00-08:00",
        "stopOn": null
      },
      "status": "draft"
    }
  ]
}
```

## Query

Retrieving a collection of Engagement Studio Programs follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

## Download Program Structure

An encrypted and base64 encoded Engagement Studio Program can be downloaded using the Download Program Structure endpoint. This file holds an Engagement Studio Program structure without specific information from the source (such as object IDs). A downloaded program structure file is **required** to create an Engagement Studio Program using the [Create with File](#create-with-file) endpoint.

Example request:

```text
GET /api/v5/objects/engagement-studio-programs/50/download-program-structure
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```text
HTTP/1.1 200 OK
Content-Type: text
Content-Disposition: attachment; filename="engagement_studio_program_50_structure.txt"
Content-Description: Engagement Studio Program Structure
Content-Transfer-Encoding: text
```

```text
oespdZXNfYXBpX29wYXF1ZV9jb3B5eyJ3b3JrZmxvdyI6eyJkZXNjcmlwdGlvbiI6bnVsbCwidHlwZSI6IjQiLCJp
c19hcmNoaXZlZCI6ZmFsc2UsIm93bmVyX2lkIjpudWxsLCJjcm1faWQiOm51bGwsImFwcF9yZWxlYXNlX3ZlcnNpb
24iOiJyMjEyLjEuMCJ9LCJub2RlcyI6W3siaWQiOiIzMTQ4NTYiLCJuYW1lIjoiQWN0aW9uLkFkZC5Uby5MaXN0Ii
wibmFtZV9pbmRleCI6IjAiLCJ0eXBlIjoiMiIsInZhbHVlIjpudWxsLCJwYXJhbWV0ZXJzIjpudWxsLCJtYXRjaF9
0eXBlIjpudWxsLCJ0aW1lb3V0IjoiMCIsImNybV9pZCI6bnVsbCwiaXNfYXJjaGl2ZWQiOmZhbHNlfSx7ImlkIjoi
MzE0ODIwIiwibmFtZSI6IkFjdGlvbi5BZGp1c3QuU2NvcmUiLCJuYW1lX2luZGV4IjoiMCIsInR5cGUiOiIyIiwid
mFsdWUiOm51bGwsInBhcmFtZXRlcnMiOm51bGwsIm1hdGNoX3R5cGUiOm51bGwsInRpbWVvdXQiOiIwIiwiY3JtX2
lkIjpudWxsLCJpc19hcmNoaXZlZCI6ZmFsc2V9LHsiaWQiOiIzMTQ4NDEiLCJuYW1lIjoiQWN0aW9uLkFkanVzdC5
TY29yZSIsIm5hbWVfaW5kZXgiOiIxIiwidHlwZSI6IjIiLCJ2YWx1ZSI6bnVsbCwicGFyYW1ldGVycyI6bnVsbCwi
bWF0Y2hfdHlwZSI6bnVsbCwidGltZW91dCI6IjAiLCJjcm1faWQiOm51bGwsImlzX2FyY2hpdmVkIjpmYWxzZX0se
yJpZCI6IjMxNDg1MCIsIm5hbWUiOiJBY3Rpb24uQWRqdXN0LlNjb3JlIiwibmFtZV9pbmRleCI6IjIiLCJ0eXBlIj
oiMiIsInZhbHVlIjpudWxsLCJwYXJhbWV0ZXJzIjpudWxsLCJtYXRjaF90eXBlIjpudWxsLCJ0aW1lb3V0IjoiMCI
sImNybV9pZCI6bnVsbCwiaXNfYXJjaGl2ZWQiOmZhbHNlfSx7ImlkIjoiMzE0ODUzIiwibmFtZSI6IkFjdGlvbi5B
IndvcmtmbG93X25vZGVfaWQiOiIzMTQ4NzQiLCJ0eXBlIjoiNSIsInN1YnR5cGUiOm51bGwsInZhbHVlIjpudWxsL
CJvYmplY3RfdHlwZSI6ImVtYWlsX3RlbXBsYXRlIiwicGFyYW1ldGVycyI6bnVsbCwic29ydF9vcmRlciI6IjAiLC
Jpc19hcmNoaXZlZCI6ZmFsc2V9XX0=
```

## Create with File

An Engagement Studio Program POST request must have a JSON body with all required fields specified, as described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#create-using-post). An Engagement Studio Program file obtained from the [Download Program Structure](#download-program-structure) endpoint is also **required**, and must be uploaded to the body of the request.

Example Request:

```text
POST /api/v5/objects/engagement-studio-programs/?fields=id,name,status,businessHours,prospectsMultipleEntry
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: multipart/form-data; boundary=----boundary-marker

----boundary-marker
Content-Disposition: form-data; name="file"; filename="engagement_studio_program_1_structure.txt"

<file-data>
```

```json
{
  "name": "Engagement Studio Program API",
  "folderId": 45
}
```

Example response

```text
HTTP/1.1 200 OK
Content-Type: application/json
Location: https://pi.pardot.com/api/v5/objects/engagement-studio-programs/50?fields=id,name,status,businessHours,prospectsMultipleEntry,schedule
```

```json
{
  "values": [
    {
      "id": 50,
      "businessHours": {
        "days": ["Mon", "Wed", "Fri"],
        "endTime": "16:00:00",
        "startTime": "09:00:00",
        "timezone": "America/New_York"
      },
      "name": "ES Program 2",
      "prospectsMultipleEntry": {
        "minimumDurationInDays": 5,
        "maximumEntries": 3
      },
      "schedule": {
        "createdAt": "2024-02-12T10:13:40-08:00",
        "startOn": "2024-02-13T11:15:00-08:00",
        "stopOn": null
      },
      "status": "draft"
    }
  ]
}
```

The fields in the response body and `location` header are the same as the fields specified on the example request.

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `updatedAt`

Example request:

```text
GET /api/v5/objects/engagement-studio-programs?fields=id,name,folderId&orderBy=id
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```text
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
{
  "values": [
    {
      "id": 30,
      "name": "ES Program 1",
      "folderId": 1
    },
    {
      "id": 50,
      "name": "ES Program 2",
      "folderId": 2
    },
    {
      "id": 75,
      "name": "ES Program 3",
      "folderId": 10
    }
  ]
}
```

### Filtering Results

When executing a query for Engagement Studio Programs, use these parameters to filter the results. Specify parameters in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any Engagement Studio Program where ID is equal to the given integer value.                        |
| `idList`                   | Returns any Engagement Studio Program where ID is included in the given list of values.                    |
| `idGreaterThan`            | Returns any Engagement Studio Program where ID is greater than the specified value, non-inclusive.         |
| `idGreaterThanOrEqualTo`   | Returns any Engagement Studio Program where ID is greater than or equal to the specified value.            |
| `idLessThan`               | Returns any Engagement Studio Program where ID is less than the specified value, non-inclusive.            |
| `idLessThanOrEqualTo`      | Returns any Engagement Studio Program where ID is less than or equal to the specified value.               |
| `createdAt`                | Returns any Engagement Studio Program where `createdAt` is equal to the given datetime value.              |
| `createdAtAfter`           | Returns any Engagement Studio Program where `createdAt` is after the given datetime value, non-inclusive.  |
| `createdAtAfterOrEqualTo`  | Returns any Engagement Studio Program where `createdAt` is after or equal to the given datetime value.     |
| `createdAtBefore`          | Returns any Engagement Studio Program where `createdAt` is before the given datetime value, non-inclusive. |
| `createdAtBeforeOrEqualTo` | Returns any Engagement Studio Program where `createdAt` is before or equal to the given datetime value.    |
| `updatedAt`                | Returns any Engagement Studio Program where `updatedAt` is equal to the given datetime value.              |
| `updatedAtAfter`           | Returns any Engagement Studio Program where `updatedAt` is after the given datetime value, non-inclusive.  |
| `updatedAtAfterOrEqualTo`  | Returns any Engagement Studio Program where `updatedAt` is after or equal to the given datetime value.     |
| `updatedAtBefore`          | Returns any Engagement Studio Program where `updatedAt` is before the given datetime value, non-inclusive. |
| `updatedAtBeforeOrEqualTo` | Returns any Engagement Studio Program where `updatedAt` is before or equal to the given datetime value.    |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`.        |

Example request:

```text
GET /api/v5/objects/engagement-studio-programs?fields=id,name,status,businessHours,prospectsMultipleEntry&id=50
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```text
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
{
  "values": [
    {
      "id": 50,
      "businessHours": {
        "days": ["Mon", "Wed", "Fri"],
        "endTime": "16:00:00",
        "startTime": "09:00:00",
        "timezone": "America/New_York"
      },
      "name": "ES Program 2",
      "prospectsMultipleEntry": {
        "minimumDurationInDays": 5,
        "maximumEntries": 3
      },
      "status": "draft"
    }
  ]
}
```

## Enums

### Engagement Studio Program State

- `draft`: The program has never been run and can be edited.
- `running`: The program is currently running and can't be edited.
- `paused`: The program isn't running and is eligible for edits (not supported at this time).
- `starting`: The program is in the process of starting and can't be edited.
- `scheduled`: The program is scheduled to start.
