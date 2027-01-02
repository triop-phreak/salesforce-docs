---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16722d45ae914ccfd35e49c98460b3fd369d7ea8df2e78c8ef2f7f0771ae08bd
title: List Membership Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/list-membership-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/list-membership-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad0efd44b2e03435522da25efdba619c07aeff2549e14c9e9e3ace27b48e5695
products:
  - Marketing Cloud Account Engagement
---
# List Membership Object

A list is a group of prospects that you can use to send list emails or to feed engagement programs. Use list membership resources to add and remove prospects to your static email lists, and to learn which prospects belong to which lists. Learn more about list membership in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_segmentation_adding_prospects_to_lists_overview.htm).

The API to access the List Membership object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                        | **Ability Requirements**                                                    |
| ------------- | ------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/list-memberships?<params>`      | Marketing > Segmentation > Create AND Prospect > Prospects > Create ability |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/list-memberships/<id>?<params>` | Marketing > Segmentation > View AND Prospect > Prospects > View ability     |
| Update        | `PATCH`       | `https://pi.pardot.com/api/v5/objects/list-memberships/<id>?<params>` | Marketing > Segmentation > Create AND Prospect > Prospects > Create ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/list-memberships?<params>`      | Marketing > Segmentation > View AND Prospect > Prospects > View ability     |
| Delete        | `DELETE`      | `https://pi.pardot.com/api/v5/objects/list-memberships/<id>`          | Marketing > Segmentation > Delete AND Prospect > Prospects > Delete ability |

## Fields

### Read-Only Fields

| **Field**     | **Type**                   | **Description**                                                                                                           |
| ------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `id`          | Integer                    | Account Engagement ID for this list membership.                                                                           |
| `createdAt`   | DateTime                   | The time that this list membership was created. Reported in API user's preferred timezone.                                |
| `updatedAt`   | DateTime                   | The time that this list membership was last updated. Reported in API user's timezone.                                     |
| `createdById` | Integer                    | ID of the user who created this list membership.                                                                          |
| `updatedById` | Integer                    | ID of the user who last updated this list membership.                                                                     |
| `isDeleted`   | Boolean                    | When `true`, the list membership is in the Account Engagement recycle bin.                                                |
| `prospect`    | [Prospect](https://developer.salesforce.com/docs/marketing/pardot/guide/prospect-v5.md) | Prospect object representing the prospect associated with the list membership. See documentation for Prospect for fields. |
| `createdBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who created this object. See documentation for User for fields.                         |
| `updatedBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who last updated this object. See documentation for User for fields.                    |
| `list`        | [List](https://developer.salesforce.com/docs/marketing/pardot/guide/list-v5.md)         | List object representing the list associated with the list membership. See documentation for List for fields.             |

### Optional Editable Fields

| **Field**    | **Type** | **Description**                                                                                                                            |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `optedOut`   | Boolean  | When `true`, the prospect is unsubscribed from receiving emails from this list. You can opt out prospects, but you can't opt them back in. |
| `listId`     | Integer  | Account Engagement ID of the list for this membership                                                                                      |
| `prospectID` | Integer  | Account Engagement ID of the prospect for this membership                                                                                  |

## List Membership Create

Create a list membership following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-create).

Example Request

```bash
POST /api/v5/objects/list-memberships?fields=id,optedOut,createdAt,updatedAt,createdById,updatedById,list.name,list.id,prospect.id,prospect.firstName,prospect.lastName,prospect.email HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
	"listId": 500,
    "prospectId": 20000,
    "optedOut": false
}
```

Example Response

```json
{
  "id": 70000,
  "createdAt": "2021-12-01T10:54:36-08:00",
  "createdById": 2479182,
  "list": {
    "id": 500,
    "name": "Education Nurture"
  },
  "optedOut": false,
  "prospect": {
    "id": 20000,
    "email": "jdoe@company.com",
    "firstName": "Justine",
    "lastName": "Monahan"
  },
  "updatedAt": "2021-12-01T10:54:36-08:00",
  "updatedById": 2479182
}
```

## List Membership Read

Retrieve a single list membership following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example Request

```bash
GET /api/v5/objects/prospects/101?fields=id,email,firstName
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 101,
    "email": "jane.doe@example.com",
    "firstName": "Jane"
}
```

## List Membership Update

Updating a list membership follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

Example Request

```bash
PATCH /api/v5/objects/list-memberships/10000?fields=id,listId,prospectId,optedOut,createdAt,updatedAt,createdById,updatedById,prospect.id,prospect.firstName,prospect.lastName,prospect.email HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>

{
	"optedOut": true
}

```

Example Response

```json
{
  "id": 10000,
  "createdAt": "2021-05-30T07:20:24-07:00",
  "createdById": 2479182,
  "listId": 22839,
  "optedOut": true,
  "prospect": {
    "id": 1866611,
    "email": "frankie.ledner@example.com",
    "firstName": "Frankie",
    "lastName": "Ledner"
  },
  "prospectId": 1866611,
  "updatedAt": "2021-12-01T10:48:28-08:00",
  "updatedById": 2479182
}
```

## List Membership Delete

Deleting a list membership follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

Example Request

```bash
DELETE /api/v5/objects/list-memberships/10001
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

`204 No Content`

## List Membership Query

Retrieve a collection of list memberships following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

### Sortable Fields

- `id`
- `createdAt`
- `updatedAt`
- `listId`

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**                | **Description**                                                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                         | Returns any list membership where ID is equal to the given integer value.                           |
| `idList`                     | Returns any list membership where ID is included in the given list of values.                       |
| `idGreaterThan`              | Returns any list membership where ID is greater than the specified value, non-inclusive.            |
| `idGreaterThanOrEqualTo`     | Returns any list membership where ID is greater than or equal to the specified value.               |
| `idLessThan`                 | Returns any list membership where ID is less than the specified value, non-inclusive.               |
| `idLessThanOrEqualTo`        | Returns any list membership where ID is less than or equal to the specified value.                  |
| `createdAt`                  | Returns any list membership where CreatedAt is equal to the given datetime value.                   |
| `createdAtAfter`             | Returns any list membership where CreatedAt is after the given datetime value, non-inclusive.       |
| `createdAtAfterOrEqualTo`    | Returns any list membership where CreatedAt is after or equal to the given datetime value.          |
| `createdAtBefore`            | Returns any list membership where CreatedAt is before the given datetime value, non-inclusive.      |
| `createdAtBeforeOrEqualTo`   | Returns any list membership where CreatedAt is before or equal to the given datetime value.         |
| `updatedAt`                  | Returns any list membership where UpdatedAt is equal to the given datetime value.                   |
| `updatedAtAfter`             | Returns any list membership where UpdatedAt is after the given datetime value, non-inclusive.       |
| `updatedAtAfterOrEqualTo`    | Returns any list membership where UpdatedAt is after or equal to the given datetime value.          |
| `updatedAtBefore`            | Returns any list membership where UpdatedAt is before the given datetime value, non-inclusive.      |
| `updatedAtBeforeOrEqualTo`   | Returns any list membership where UpdatedAt is before or equal to the given datetime value.         |
| `listId`                     | Returns any list membership where listId is equal to the given integer value.                       |
| `listIdGreaterThan`          | Returns any list membership where listId is greater than the specified value, non-inclusive.        |
| `listIdGreaterThanOrEqualTo` | Returns any list membership where listId is greater than or equal to the specified value.           |
| `listIdLessThan`             | Returns any list membership where listId is less than the specified value, non-inclusive.           |
| `listIdLessThanOrEqualTo`    | Returns any list membership where listId is less than or equal to the specified value.              |
| `prospectId`                 | Returns any list membership where prospectId is equal to the given integer value.                   |
| `deleted`                    | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example Request

```bash
GET /api/v5/objects/list-memberships?fields=id,listId,prospectId,optedOut,createdAt,updatedAt&orderBy=id
Host: pi.pardot.com
Authorization: Bearer <access-token>

```

Example Response

```json
"values": [
        {
            "id": 10001,
            "createdAt": "2021-05-30T09:17:54-07:00",
            "listId": 22853,
            "optedOut": false,
            "prospectId": 1866483,
            "updatedAt": "2021-05-30T09:17:54-07:00",
        },
         {
            "id": 10002,
            "createdAt": "2021-05-30T09:17:54-07:00",
            "listId": 22853,
            "optedOut": false,
            "prospectId": 1866605,
            "updatedAt": "2021-05-30T09:17:54-07:00",
```
