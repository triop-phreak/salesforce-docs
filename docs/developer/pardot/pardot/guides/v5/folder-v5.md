---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19d924413f9e9880a30a76f890d6226de2b5b2d4e4c64c49c299e176841c765a
title: Folder Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/folder-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b5359b3b2b046db25f8e0ddc8b2e858308e448912c1839d8cf568a174b8709b
products:
  - Marketing Cloud Account Engagement
---
# Folder Object

Organize and nest your content and marketing assets in a way that makes sense for your team. Learn about folders in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_content_folders_parent.htm).

The API access to the Folder object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                               | **Ability Requirements**       |
| ------------- | ------------- | ------------------------------------------------------------ | ------------------------------ |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/folders/<id>?<params>` | Admin > Folders > View ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/folders?<params>`      | Admin > Folders > View ability |

## Fields

### Read-Only Fields

| **Field**        | **Type**                 | **Description**                                                                                                         |
| ---------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `id`             | Integer                  | ID of the object.                                                                                                       |
| `name`           | String                   | The name of the folder.                                                                                                 |
| `parentFolderId` | Integer                  | ID of the folder containing this folder. This value is null when the folder is a root folder and doesn't have a parent. |
| `path`           | String                   | The names of each folder from the root folder separated with forward slashes (/).                                       |
| `usePermissions` | Boolean                  | True if the folder is configured to use permissions.                                                                    |
| `createdAt`      | DateTime                 | Creation time of the object.                                                                                            |
| `updatedAt`      | DateTime                 | Last update time of the object.                                                                                         |
| `createdById`    | Integer                  | ID of the user who created this object.                                                                                 |
| `updatedById`    | Integer                  | ID of the user who last updated this object.                                                                            |
| `createdBy`      | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)     | User object representing the user who created this object. See documentation for User for fields.                       |
| `updatedBy`      | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)     | User object representing the user who last updated this object. See documentation for User for fields.                  |
| `parentFolder`   | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md) | JSON object representing the folder for this object. See documentation for Folder for fields.                           |

## Folder Query

Folders let you organize your content and apply permissions to control who can access your assets. Learn more about folders in [Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_content_folders_parent.htm).

Retrieving a collection of folders follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`

### Filtering Results

When executing a query for folders, use these parameters to filter the results. Specify parameters in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**                        | **Description**                                                                                    |
| ------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `id`                                 | Returns any folders where ID is equal to the given integer value.                                  |
| `idList`                             | Returns any folders where ID is included in the given list of values.                              |
| `idGreaterThan`                      | Returns any folders where ID is greater than the specified value, non-inclusive.                   |
| `idGreaterThanOrEqualTo`             | Returns any folders where ID is greater than or equal to the specified value.                      |
| `idLessThan`                         | Returns any folders where ID is less than the specified value, non-inclusive.                      |
| `idLessThanOrEqualTo`                | Returns any folders where ID is less than or equal to the specified value.                         |
| `name`                               | Returns any folders where Name is equal to the given string value.                                 |
| `parentFolderId`                     | Returns any folders where the `parentFolderId` is equal to the given integer value.                |
| `parentFolderIdGreaterThan`          | Returns any folders where the `parentFolderId` is greater than the specified value, non-inclusive. |
| `parentFolderIdGreaterThanOrEqualTo` | Returns any folders where the `parentFolderId` is greater than or equal to the specified value.    |
| `parentFolderIdLessThan`             | Returns any folders where the `parentFolderId` is less than the specified value, non-inclusive.    |
| `parentFolderIdLessThanOrEqualTo`    | Returns any folders where the `parentFolderId` is less than or equal to the specified value.       |
| `parentFolderIdIsNull`               | Returns any folders where the `parentFolderId` is null when `true` is specified.                   |
| `parentFolderIdIsNotNull`            | Returns any folders where the `parentFolderId` isn’t null when `true` is specified.                |

Example request:

```bash
GET /api/v5/objects/folders?fields=id,name,parentFolder.id,parentFolder.name&parentFolderId=1723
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
      "id": 9872,
      "name": "Example Folder 1",
      "parentFolder": {
        "id": 1723,
        "name": "Files"
      }
    },
    {
      "id": 10348,
      "name": "Example Folder 2",
      "parentFolder": {
        "id": 1723,
        "name": "Files"
      }
    }
  ]
}
```
