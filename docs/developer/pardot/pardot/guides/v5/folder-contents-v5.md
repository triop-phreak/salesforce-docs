---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6df3fb776a6d018d5ea543355979a1d5532ba25955c4f55db8c518682ec139c8
title: Folder Contents Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/folder-contents-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/folder-contents-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83049a06a897843410e2eca3364b0779ca61a862f59f21484412b256af4ebc2
products:
  - Marketing Cloud Account Engagement
---
# Folder Contents Object

View all objects contained within Folders.

The API access to the Folder Contents object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                       | **Ability Requirements**       |
| ------------- | ------------- | -------------------------------------------------------------------- | ------------------------------ |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/folder-contents/<id>?<params>` | Admin > Folders > View ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/folder-contents?<params>`      | Admin > Folders > View ability |

## Fields

### Read-Only Fields

| **Field**     | **Type**             | **Description**                                                                                                            |
| ------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `id`          | Integer              | ID of the folder content storing the folder-to-object relationship.                                                        |
| `folderId`    | Integer              | ID of the folder containing the object with `objectId` below.                                                              |
| `folderRef`   | String               | The URL for reading the specific folder with `folderId` above.                                                             |
| `objectType`  | Enum                 | Type of object referenced by `objectId` below. See [Folder Contents Object Type Enum](#folder-contents-object-type) below. |
| `objectId`    | Integer              | ID of the object contained in the folder.                                                                                  |
| `objectName`  | String               | Name of the object contained in the folder.                                                                                |
| `objectRef`   | String               | The URL for reading the specific object with `objectId` above.                                                             |
| `createdAt`   | DateTime             | Creation time of the object.                                                                                               |
| `updatedAt`   | DateTime             | Last update time of the object.                                                                                            |
| `createdById` | Integer              | ID of the user who created this object.                                                                                    |
| `updatedById` | Integer              | ID of the user who last updated this object.                                                                               |
| `createdBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | User object representing the user who created this object. See documentation for User for fields.                          |
| `updatedBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | User object representing the user who last updated this object. See documentation for User for fields.                     |

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `folderId`
- `createdAt`
- `updatedAt`

Example request:

```bash
GET /api/v5/objects/folder-contents?fields=id,folderId,objectId&orderBy=folderId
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
            "folderId": 1,
            "objectId": 3
        },
        {
            "id": 50,
            "folderId": 2,
            "objectId": 5
        },
        {
            "id": 75,
            "folderId": 10,
            "objectId": 1
        }
    ]
}
```

### Filtering Results

When executing a query for Folder Contents, use these parameters to filter the results. Specify parameters in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any folder contents where ID is equal to the given integer value.                           |
| `idList`                   | Returns any folder contents where ID is included in the given list of values.                       |
| `idGreaterThan`            | Returns any folder contents where ID is greater than the specified value, non-inclusive.            |
| `idGreaterThanOrEqualTo`   | Returns any folder contents where ID is greater than or equal to the specified value.               |
| `idLessThan`               | Returns any folder contents where ID is less than the specified value, non-inclusive.               |
| `idLessThanOrEqualTo`      | Returns any folder contents where ID is less than or equal to the specified value.                  |
| `folderId`                 | Returns any folder contents where `folderId` is equal to the given integer value.                   |
| `objectType`               | Returns any folder contents where `objectType` is equal to the given string value.                  |
| `objectId`                 | Returns any folder contents where `objectId` is equal to the given integer value.                   |
| `objectName`               | Returns any folder contents where `objectName` is equal to the given string value.                  |
| `createdById`              | Returns any folder contents where `createdById` is equal to the given integer value.                |
| `updatedById`              | Returns any folder contents where `updatedById` is equal to the given integer value.                |
| `createdAt`                | Returns any folder contents where `createdAt` is equal to the given datetime value.                 |
| `createdAtAfter`           | Returns any folder contents where `createdAt` is after the given datetime value, non-inclusive.     |
| `createdAtAfterOrEqualTo`  | Returns any folder contents where `createdAt` is after or equal to the given datetime value.        |
| `createdAtBefore`          | Returns any folder contents where `createdAt` is before the given datetime value, non-inclusive.    |
| `createdAtBeforeOrEqualTo` | Returns any folder contents where `createdAt` is before or equal to the given datetime value.       |
| `updatedAt`                | Returns any folder contents where `updatedAt` is equal to the given datetime value.                 |
| `updatedAtAfter`           | Returns any folder contents where `updatedAt` is after the given datetime value, non-inclusive.     |
| `updatedAtAfterOrEqualTo`  | Returns any folder contents where `updatedAt` is after or equal to the given datetime value.        |
| `updatedAtBefore`          | Returns any folder contents where `updatedAt` is before the given datetime value, non-inclusive.    |
| `updatedAtBeforeOrEqualTo` | Returns any folder contents where `updatedAt` is before or equal to the given datetime value.       |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/folder-contents?fields=id,folderId,folderRef,objectType,objectId,objectName,objectRef,createdById,updatedById,createdAt,updatedAt&folderId=6&objectId=11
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
        "id": 154,
        "createdAt": "2023-02-20T10:03:59-05:00",
        "createdById": 7,
        "folderId": 6,
        "folderRef": "https://pi.pardot.com/api/v5/objects/folders/6?fields=id,createdAt,createdById,name,parentFolderId,path,updatedAt,updatedById,usePermissions",
        "objectId": 11,
        "objectName": "Example Object Name",
        "objectRef": "https://pi.pardot.com/api/v5/objects/engagement-studio-programs/11?fields=id,name,folderId,status,isDeleted,createdAt,createdById,updatedAt,updatedById,salesforceId,description,businessHours,prospectsMultipleEntry,recipientListIds,suppressionListIds",
        "objectType": "engagement-studio-program",
        "updatedAt": "2023-02-20T10:09:25-05:00",
        "updatedById": 7
      }
  ]
}
```

## Enums

### Folder Contents Object Type

- Automation Rules
- [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)
- [Custom Redirect](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-redirect-v5.md)
- Drip Program
- [Dynamic Content](https://developer.salesforce.com/docs/marketing/pardot/guide/dynamic-content-v5.md)
- [Email](https://developer.salesforce.com/docs/marketing/pardot/guide/email-v5.md)
- Email Draft
- [Email Template](https://developer.salesforce.com/docs/marketing/pardot/guide/email-template-v5.md)
- Email Template Draft
- [Engagement Studio Program](https://developer.salesforce.com/docs/marketing/pardot/guide/engagement-studio-program-v5.md)
- [File](https://developer.salesforce.com/docs/marketing/pardot/guide/file-v5.md)
- [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)
- [Form](https://developer.salesforce.com/docs/marketing/pardot/guide/form-v5.md)
- [Form Handler](https://developer.salesforce.com/docs/marketing/pardot/guide/form-handler-v5.md)
- [Landing Page](https://developer.salesforce.com/docs/marketing/pardot/guide/landing-page-v5.md)
- [Layout Template](https://developer.salesforce.com/docs/marketing/pardot/guide/layout-template-v5.md)
- [List](https://developer.salesforce.com/docs/marketing/pardot/guide/list-v5.md)
- Multivariate Test
