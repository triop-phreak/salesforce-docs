---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dd88ec2c5658096d225b30340bdce0aea2ded066f34a4f5a735bd3c28589b50
title: Tagged Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/tagged-object-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0722a3a816a6441b3dca9d3e0157794de28dea3289c2deef17b9ac27793f87a2
products:
  - Marketing Cloud Account Engagement
---
# Tagged Object

Use Tagged Object resources to learn more about the Account Engagement objects that are tagged. Discover the type and ID of the tagged objects, the tag ID, and the time the tag was applied.

The API to access the Tagged Object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                      | **Ability Requirements**               |
|---------------|---------------|---------------------------------------------------------------------|----------------------------------------|
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/tagged-objects/<id>?<params>` | Marketing > Segmentation > Tags > View |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/tagged-objects?<params>`      | Marketing > Segmentation > Tags > View |

## Fields

### Read-Only Fields

| **Field**     | **Type**           | **Description**                                               |
|---------------|--------------------|---------------------------------------------------------------|
| `id`          | Integer            | The ID of the tagged object.                                  |
| `tagId`       | Integer            | The ID of the tag.                                            |
| `objectType`  | Enum               | The [object type](#object-type) of the tagged object.         |
| `objectId`    | Integer            | The ID of the tagged object.                                  |
| `objectName`  | String             | The name of the tagged object.                                |
| `createdAt`   | DateTime           | The date and time when the tag was added to the object.       |
| `createdById` | Integer            | The ID of the user who added the tag to the object.           |
| `createdBy`   | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md) | An object that represents the user who created the object.    |
| `tag`         | [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md)   | An object that represents the tag associated with the object. |

## Read

Retrieve a single Tagged Object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example Request:

```bash
GET /api/v5/objects/tagged-object/5000?fields=id,tagId,objectName,objectType
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 5500,
    "tagId": 344,
    "objectName": "Athenasius Alexander",
    "objectType": "prospect"
}
```

## Query

Retrieving a collection of tagged objects follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

Example Request:

```bash
GET /api/v5/objects/tagged-objects?fields=id,objectName,objectType,tagId
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
"values": [
    {
        "id": 6000,
        "createdById": 540,
        "objectId": 450,
        "objectName": "Standard Form",
        "objectType": "form",
        "tagId": 100
    },
    {
        "id": 7500,
        "createdById": 540,
        "objectId": 451,
        "objectName": "Contact Us",
        "objectType": "landing-page",
        "tagId": 101
    },
]
```

### Sortable Fields

To sort queries, include the `orderBy` parameter. This table lists possible values for the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

| **Parameter** | **Description**                                                                                                                         |
|---------------|-----------------------------------------------------------------------------------------------------------------------------------------|
| `id`          | The ID of the tagged object.                                                                                                            |
| `createdAt`   | The date and time when the tagged object record was created. The time zone for this property is based on the time zone of the API user. |


### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                              |
|----------------------------|----------------------------------------------------------------------------------------------|
| `id`                       | Returns any tagged object where ID is equal to the given integer value.                      |
| `idList`                   | Returns any tagged object where ID is included in the given list of values.                  |
| `idGreaterThan`            | Returns any tagged object where ID is greater than the specified value, non-inclusive.       |
| `idGreaterThanOrEqualTo`   | Returns any tagged object where ID is greater than or equal to the specified value.          |
| `idLessThan`               | Returns any tagged object where ID is less than the specified value, non-inclusive.          |
| `idLessThanOrEqualTo`      | Returns any tagged object where ID is less than or equal to the specified value.             |
| `tagId`                    | Returns any tagged object where tagId is equal to the given tagId                            |
| `objectType`               | Returns any tagged object where objectType is equal to the given objectType                  |
| `objectId`                 | Returns any tagged object where objectId is equal to the given objectId                      |
| `objectName`               | Returns any tagged object where objectName is equal to the given objectName                  |
| `createdAt`                | Returns any tagged object where CreatedAt is equal to the given datetime value.              |
| `createdAtAfter`           | Returns any tagged object where CreatedAt is after the given datetime value, non-inclusive.  |
| `createdAtAfterOrEqualTo`  | Returns any tagged object where CreatedAt is after or equal to the given datetime value.     |
| `createdAtBefore`          | Returns any tagged object where CreatedAt is before the given datetime value, non-inclusive. |
| `createdAtBeforeOrEqualTo` | Returns any tagged object where CreatedAt is before or equal to the given datetime value.    |

## Enums

### Object Type

- [campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md)
- [custom-field](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-field-v5.md)
- [custom-redirect](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-redirect-v5.md)
- [dynamic-content](https://developer.salesforce.com/docs/marketing/pardot/guide/dynamic-content-v5.md)
- [email](https://developer.salesforce.com/docs/marketing/pardot/guide/email-v5.md)
- [email-template](https://developer.salesforce.com/docs/marketing/pardot/guide/email-template-v5.md)
- [file](https://developer.salesforce.com/docs/marketing/pardot/guide/file-v5.md)
- [form-field](https://developer.salesforce.com/docs/marketing/pardot/guide/form-field-v5.md)
- [form-handler](https://developer.salesforce.com/docs/marketing/pardot/guide/form-handler-v5.md)
- [form](https://developer.salesforce.com/docs/marketing/pardot/guide/form-v5.md)
- [landing-page](https://developer.salesforce.com/docs/marketing/pardot/guide/landing-page-v5.md)
- [layout-template](https://developer.salesforce.com/docs/marketing/pardot/guide/layout-template-v5.md)
- [list](https://developer.salesforce.com/docs/marketing/pardot/guide/list-v5.md)
- [prospect](https://developer.salesforce.com/docs/marketing/pardot/guide/prospect-v5.md)
- [user](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)
