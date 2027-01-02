---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eb2ec2fd7a949645cb1f023fd5017aab1cfbe509e33289093bcb91ecbfeb1e5
title: User Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/user-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8663711fb0a7142da087990d31c33e4dbad667ee25fb83f222298288bda5d71
products:
  - Marketing Cloud Account Engagement
---
# User Object

User resources tell you about the Account Engagement users in your organization. Learn more about users in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_users_managing_users.htm).

The API to access the User object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                 | **Ability Requirements**                                           |
| ------------- | ------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/users/<id>?<params>`     | Admin > User > View                                                |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/users?<params>`          | Admin > User > View                                                |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/users/<id>/do/addTag`    | Admin > User > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/users/<id>/do/removeTag` | Admin > User > Create AND Marketing > Segmentation > Tags > Create |

## Fields

### Read-Only Fields

| **Field**                | **Type** | **Description**                                                                                       |
| ------------------------ | -------- | ----------------------------------------------------------------------------------------------------- |
| `id`                     | Integer  | ID of the object.                                                                                     |
| `email`                  | String   | Email address of the user.                                                                            |
| `firstName`              | String   | First name of the user.                                                                               |
| `username`               | String   | Formatted as an email address, though distinct from the email field on the user object.               |
| `jobTitle`               | String   | Job title of the user.                                                                                |
| `role`                   | String   | Role ID of the user.                                                                                  |
| `roleName`               | String   | Role name of the user.                                                                                |
| `salesforceId`           | String   | Salesforce Id of the object.                                                                          |
| `isDeleted`              | Boolean  | True if the object is in the recycle bin in Account Engagement.                                       |
| `createdAt`              | DateTime | Creation time of this object.                                                                         |
| `updatedAt`              | DateTime | Last updated time for the object.                                                                     |
| `createdById`            | Integer  | ID of the user who created the object.                                                                |
| `updatedById`            | Integer  | ID of the user who last updated the object.                                                           |
| `createdBy`              | User     | User object representing the user who created the object. See documentation for User for fields.      |
| `updatedBy`              | User     | User object representing the user who last updated the object. See documentation for User for fields. |
| `tagReplacementLanguage` | Enum     | Merge language of the user signature. Can be `"pml"`, `"hml"`, or `"undetermined"`.                   |

## User Read

Retrieve a single user following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/users/101?fields=id,isDeleted,role,roleName,username
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 101,
    "isDeleted": false,
    "role": "1",
    "roleName": "Administrator",
    "username": "jane.doe@example.com"
}
```

## User Query

Retrieving a collection of users follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `updatedAt`

Example request:

```bash
GET /api/v5/objects/users?fields=id,isDeleted,role,roleName,username&orderBy=id
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 101,
            "isDeleted": false,
            "role": "1",
            "roleName": "Administrator",
            "username": "jane.doe@example.com"
        }
    ]
}

```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any user where ID is equal to the given integer value.                                      |
| `idList`                   | Returns any user where ID is included in the given list of values.                                  |
| `idGreaterThan`            | Returns any users where ID is greater than the specified value, non-inclusive.                      |
| `idGreaterThanOrEqualTo`   | Returns any users where ID is greater than or equal to the specified value.                         |
| `idLessThan`               | Returns any users where ID is less than the specified value, non-inclusive.                         |
| `idLessThanOrEqualTo`      | Returns any users where ID is less than or equal to the specified value.                            |
| `email`                    | Returns any user where Email is equal to the given string value.                                    |
| `createdAt`                | Returns any user where CreatedAt is equal to the given datetime value.                              |
| `createdAtAfter`           | Returns any user where CreatedAt is after the given datetime value, non-inclusive.                  |
| `createdAtAfterOrEqualTo`  | Returns any user where CreatedAt is after or equal to the given datetime value.                     |
| `createdAtBefore`          | Returns any user where CreatedAt is before the given datetime value, non-inclusive.                 |
| `createdAtBeforeOrEqualTo` | Returns any user where CreatedAt is before or equal to the given datetime value.                    |
| `updatedAt`                | Returns any user where UpdatedAt is equal to the given datetime value.                              |
| `updatedAtAfter`           | Returns any user where UpdatedAt is after the given datetime value, non-inclusive.                  |
| `updatedAtAfterOrEqualTo`  | Returns any user where UpdatedAt is after or equal to the given datetime value.                     |
| `updatedAtBefore`          | Returns any user where UpdatedAt is before the given datetime value, non-inclusive.                 |
| `updatedAtBeforeOrEqualTo` | Returns any user where UpdatedAt is before or equal to the given datetime value.                    |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/users?fields=id,username&orderBy=id desc&idGreaterThan=100&idLessThan=200
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 101,
            "username": "jane.doe@example.com"
        }
    ]
}

```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the User object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/users/1000/do/addTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 610,
    "createdAt": "2024-09-23T18:26:49-04:00",
    "createdById": 250,
    "objectId": 1000,
    "objectType": "user",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a User object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/users/1000/do/removeTag`
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

Returns code `204 no content`.
