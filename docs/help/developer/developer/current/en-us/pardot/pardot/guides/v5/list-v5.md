---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bbb731ccf5ed40f0ad2e7e07cf14c515de9e02db112f065ad81db8e709143d5
title: List Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/list-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/list-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c033659eb4d0b07ea608190c01fd7c78d6d69a75c4cee2f509baa6e603f1d221
products:
  - Marketing Cloud Account Engagement
---
# List Object

A list is a group of prospects that you can use to send list emails or to feed engagement programs. Learn more about lists in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_segmentation_overview.htm).

The API to access the List object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                 | **Ability Requirements**                                                               |
| ------------- | ------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/lists/<id>?<params>`     | Marketing > Segmentation > Lists > View                                                |
| Create        | `POST`        | `https://pi.pardot.com/api/v5/objects/lists?<params>`          | Marketing > Segmentation > Lists > Create                                              |
| Update        | `PATCH`       | `https://pi.pardot.com/api/v5/objects/lists/<id>?<params>`     | Marketing > Segmentation > Lists > Create                                              |
| Delete        | `DELETE`      | `https://pi.pardot.com/api/v5/objects/lists/<id>`              | Marketing > Segmentation > Lists > Delete                                              |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/lists?<params>`          | Marketing > Segmentation > Lists > View                                                |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/lists/<id>/do/addTag`    | Marketing > Segmentation > Lists > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/lists/<id>/do/removeTag` | Marketing > Segmentation > Lists > Create AND Marketing > Segmentation > Tags > Create |

## Fields

### Required Editable Fields

| **Field** | **Type** | **Description**                                              |
| --------- | -------- | ------------------------------------------------------------ |
| `name`    | String   | Name of the object for identification in Account Engagement. |

### Optional Editable Fields

| **Field**     | **Type** | **Description**                                                                                                 |
| ------------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| `description` | Boolean  | A description of the list object.                                                                               |
| `title`       | String   | The name of the list object.                                                                                    |
| `isPublic`    | Boolean  | Indicates whether the list is public. If the value is `true`, the list is public.                               |
| `folderId`    | Integer  | ID of the folder containing this object. Uses the asset type's uncategorized folder if not specified on create. |
| `campaignId`  | Integer  | Account Engagement campaign related to this object. Uses `null` if not specified on create.                     |

### Read-Only Fields

| **Field**     | **Type**                   | **Description**                                                                                              |
| ------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `id`          | Integer                    | ID of this object.                                                                                           |
| `isDeleted`   | Boolean                    | True if the object is in the recycle bin in Account Engagement.                                              |
| `isDynamic`   | Boolean                    | True if the list is dynamic.                                                                                 |
| `createdAt`   | DateTime                   | Creation time of this object.                                                                                |
| `updatedAt`   | DateTime                   | Last updated time for the object.                                                                            |
| `createdById` | Integer                    | ID of the user who created the object.                                                                       |
| `updatedById` | Integer                    | ID of the user who last updated the object.                                                                  |
| `createdBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who created the object. See documentation for User for fields.             |
| `updatedBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who last updated the object. See documentation for User for fields.        |
| `campaign`    | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md) | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields. |
| `folder`      | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)     | JSON object representing the folder for this object. See documentation for Folder for fields.                |

## List Read

Retrieve a single list object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/%3Cversion5overview.md#read-(using-get)>).

Example request:

```bash
GET /api/v5/objects/lists/101?fields=id,name
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 232130,
    "name": "My List"
}
```

## List Create

Create a list following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/%3Cversion5overview.md#create-(using-post)>).

Example request:

```js
POST /api/v5/objects/lists?fields=id,name,description,title,createdById,updatedById,createdAt,updatedAt,folderId,isDeleted HTTP/1.1
Host: pi.demo.pardot.com
Authorization: Bearer XXXXXXX
Content-Length: 200

{
    "name": "List Name",
    "description": "Enter Description of the List",
    "title": "Enter Public Facing Text Here",
    "isPublic": true,
    "campaignId" : 7517,
    "folderId" : 15911
}
```

Example response:

```js
HTTP/1.1 201 Created
Content-Type: application/json
{
    "id": 242713,
    "createdAt": "2022-06-20T14:13:10-07:00",
    "createdById": 3132592,
    "description": "Enter Description of the List",
    "folderId": 15911,
    "isDeleted": false,
    "name": "List Name",
    "title": "Enter Public Facing Text Here",
    "updatedAt": "2022-06-20T14:13:10-07:00",
    "updatedById": 3132592
}
```

## List Update

Updating a list follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/%3Cversion5overview.md#update-(using-patch)>).

Example request:

```js
PATCH /api/v5/objects/lists/242713?fields=id,name,description,title,createdById,updatedById,createdAt,updatedAt,folderId,isDeleted HTTP/1.1
Host: pi.demo.pardot.com
Authorization: Bearer xxxxxx
Content-Type: application/json
Content-Length: 174
{
    "name": "updated name",
    "description" : "updated description",
    "title": "updated title",
    "isPublic": false,
    "campaignId": 7517,
    "folderId": 15911
}
```

Example response:

```js
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 242713,
    "createdAt": "2022-06-20T14:13:10-07:00",
    "createdById": 3132592,
    "description": "updated description",
    "folderId": 15911,
    "isDeleted": false,
    "name": "updated name",
    "title": "updated title",
    "updatedAt": "2022-06-20T14:16:08-07:00",
    "updatedById": 3132592
}
```

## List Delete

Deleting a list membership follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/%3Cversion5overview.md#delete-(using-delete)>).

Example request:

```js
DELETE /api/v5/objects/lists/242713 HTTP/1.1
Host: pi.demo.pardot.com
Authorization: Bearer XXXXX
```

Example response:

```js
HTTP/1.1 204 No Content
```

## List Query

Retrieving a collection of list follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/%3Cversion5overview.md#query-(using-get)>).

Retrieve a collection of lists follows the conventions described in the Version 5 Overview.

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `updatedAt`

Example request:

```bash
GET /api/v5/objects/lists?fields=id,name&orderBy=id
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
            "name": "My List"
        }
    ]
}
```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any list where ID is equal to the given integer value.                                      |
| `idList`                   | Returns any list where ID is included in the given list of values.                                  |
| `idGreaterThan`            | Returns any list where ID is greater than the specified value, non-inclusive.                       |
| `idGreaterThanOrEqualTo`   | Returns any list where ID is greater than or equal to the specified value.                          |
| `idLessThan`               | Returns any list where ID is less than the specified value, non-inclusive.                          |
| `idLessThanOrEqualTo`      | Returns any list where ID is less than or equal to the specified value.                             |
| `name`                     | Returns any list where Name is equal to the given string value.                                     |
| `createdAt`                | Returns any list where CreatedAt is equal to the given datetime value.                              |
| `createdAtAfter`           | Returns any list where CreatedAt is after the given datetime value, non-inclusive.                  |
| `createdAtAfterOrEqualTo`  | Returns any list where CreatedAt is after or equal to the given datetime value.                     |
| `createdAtBefore`          | Returns any list where CreatedAt is before the given datetime value, non-inclusive.                 |
| `createdAtBeforeOrEqualTo` | Returns any list where CreatedAt is before or equal to the given datetime value.                    |
| `updatedAt`                | Returns any list where UpdatedAt is equal to the given datetime value.                              |
| `updatedAtAfter`           | Returns any list where UpdatedAt is after the given datetime value, non-inclusive.                  |
| `updatedAtAfterOrEqualTo`  | Returns any list where UpdatedAt is after or equal to the given datetime value.                     |
| `updatedAtBefore`          | Returns any list where UpdatedAt is before the given datetime value, non-inclusive.                 |
| `updatedAtBeforeOrEqualTo` | Returns any list where UpdatedAt is before or equal to the given datetime value.                    |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/lists?fields=id,name&orderBy=id desc&idGreaterThan=200&idLessThan=300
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
            "id": 283,
            "name": "My List 1"
        },
        {
            "id": 282,
            "name": "My List 2"
        },
        {
            "id": 239,
            "name": "My List 3"
        },
        {
            "id": 202,
            "name": "My List 4"
        }
    ]
}
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the List object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/lists/1000/do/addTag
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
    "objectType": "list",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a List object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/lists/1000/do/removeTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

Returns code `204 no content`.
