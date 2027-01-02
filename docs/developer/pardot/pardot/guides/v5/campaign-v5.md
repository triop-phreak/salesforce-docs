---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 256399e2cf1be88bcdbc596d6fadb5fa7e784b32b25a4da0281c40a393ced854
title: Campaign Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/campaign-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66665d134ddf51484ca8bac795cfbec4c1fdb305de31621555331e7c4e26dbf8
products:
  - Marketing Cloud Account Engagement
---
# Campaign Object

An Account Engagement campaign tracks the first interaction that a person has with your online marketing materials. Associate your assets to an Account Engagement campaign to organize and track your marketing efforts. Learn more about Account Engagement campaigns in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_campaigns_parent.htm).

**note:** Include the authentication header with every request. For information on how to authenticate, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md).

The API to access the Campaign object collection follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| Operation                   | Verb   | URL Format                                                                         | Ability Requirements                                                                |
| --------------------------- | ------ | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Read                        | `GET`  | `https://pi.pardot.com/api/v5/objects/campaigns/<id>?<params>`                     | Marketing > Other > Campaigns > View                                                |
| Query                       | `GET`  | `https://pi.pardot.com/api/v5/objects/campaigns?<params>`                          | Marketing > Other > Campaigns > View                                                |
| Connect Salesforce Campaign | `POST` | `https://pi.pardot.com/api/v5/objects/campaigns/<id>/do/connectSalesforceCampaign` | Marketing > Other > Campaigns > Create                                              |
| Add Tag                     | `POST` | `https://pi.pardot.com/api/v5/objects/campaigns/<id>/do/addTag`                    | Marketing > Other > Campaigns > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag                  | `POST` | `https://pi.pardot.com/api/v5/objects/campaigns/<id>/do/removeTag`                 | Marketing > Other > Campaigns > Create AND Marketing > Segmentation > Tags > Create |

## Fields

### Read-Only Fields

| **Field**          | **Type**                   | **Description**                                                                                                |
| ------------------ | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `id`               | Integer                    | ID of the object.                                                                                              |
| `name`             | String                     | Name of the object for identification in Account Engagement.                                                   |
| `isDeleted`        | Boolean                    | True if the object is in the recycle bin in Account Engagement.                                                |
| `folderId`         | Integer                    | ID of the folder containing this object.                                                                       |
| `cost`             | Float                      | Cost of the campaign object.                                                                                   |
| `parentCampaignId` | Integer                    | The ID of the parent campaign.                                                                                 |
| `createdById`      | Integer                    | ID of the individual who created this object.                                                                  |
| `updatedById`      | Integer                    | ID of the individual who last updated this object.                                                             |
| `createdAt`        | DateTime                   | The timestamp of when this object was created.                                                                 |
| `updatedAt`        | DateTime                   | The timestamp of when this object was last updated.                                                            |
| `salesforceId`     | String                     | Salesforce Id of the object.                                                                                   |
| `folder`           | [Folder](https://developer.salesforce.com/docs/marketing/pardot/guide/folder-v5.md)     | JSON object representing the folder for this object. See documentation for folder for fields.                  |
| `createdBy`        | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who created this object. See documentation for User for fields.              |
| `updatedBy`        | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who last updated this object. See documentation for User for fields.         |
| `parentCampaign`   | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md) | Campaign object representing the parent campaign for this campaign. See documentation for Campaign for fields. |

## Read

Retrieve a single campaign object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/campaigns/101?fields=id,name,isDeleted
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 232130,
    "name": "My Campaign",
    "cost": null,
    "isDeleted": "false",
    "createdAt": "2021-02-08T20:10:23-08:00",
    "createdById": null,
    "name": "Website Tracking",
    "parentCampaignId": null,
    "salesforceId": null,
    "updatedAt": "2021-02-08T20:10:23-08:00",
    "updatedById": null
}
```

## Query

Retrieving a collection of campaigns follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `updatedAt`

Example request:

```bash
GET /api/v5/objects/campaigns?fields=id,name,isDeleted&orderBy=id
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
            "name": "My Campaign",
            "isDeleted": "false"
        }
    ]
}

```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `id`                       | Returns any campaigns where ID is equal to the given integer value.                                 |
| `idList`                   | Returns any campaigns where ID is included in the given list of values.                             |
| `idGreaterThan`            | Returns any campaigns where ID is greater than the specified value, non-inclusive.                  |
| `idGreaterThanOrEqualTo`   | Returns any campaigns where ID is greater than or equal to the specified value.                     |
| `idLessThan`               | Returns any campaigns where ID is less than the specified value, non-inclusive.                     |
| `idLessThanOrEqualTo`      | Returns any campaigns where ID is less than or equal to the specified value.                        |
| `name`                     | Returns any campaigns where Name is equal to the given string value.                                |
| `createdAt`                | Returns any campaigns where CreatedAt is equal to the given datetime value.                         |
| `createdAtAfter`           | Returns any campaigns where CreatedAt is after the given datetime value, non-inclusive.             |
| `createdAtAfterOrEqualTo`  | Returns any campaigns where CreatedAt is after or equal to the given datetime value.                |
| `createdAtBefore`          | Returns any campaigns where CreatedAt is before the given datetime value, non-inclusive.            |
| `createdAtBeforeOrEqualTo` | Returns any campaigns where CreatedAt is before or equal to the given datetime value.               |
| `updatedAt`                | Returns any campaigns where UpdatedAt is equal to the given datetime value.                         |
| `updatedAtAfter`           | Returns any campaigns where UpdatedAt is after the given datetime value, non-inclusive.             |
| `updatedAtAfterOrEqualTo`  | Returns any campaigns where UpdatedAt is after or equal to the given datetime value.                |
| `updatedAtBefore`          | Returns any campaigns where UpdatedAt is before the given datetime value, non-inclusive.            |
| `updatedAtBeforeOrEqualTo` | Returns any campaigns where UpdatedAt is before or equal to the given datetime value.               |
| `deleted`                  | Determines whether to return deleted records. The value can be `false` (default), `true`, or `all`. |

Example request:

```bash
GET /api/v5/objects/campaigns?fields=id,name&orderBy=id desc&idGreaterThan=200&idLessThan=300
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
            "name": "Winter Sale Campaign"
        },
        {
            "id": 282,
            "name": "Spring Sale Campaign"
        },
        {
            "id": 239,
            "name": "Promotion Campaign"
        },
        {
            "id": 202,
            "name": "Rewards Campaign"
        }
    ]
}

```

## Connect Salesforce Campaign

Associates an Account Engagement campaign to a Salesforce campaign. The field `salesforceCampaignId` is required.

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/campaigns/1000/do/connectSalesforceCampaign`
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "salesforceCampaignId": "001i000001XXXX"
}
```

Example Response

```json
{
  "id": 1000,
  "name": "Campaign 1"
}
```

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Campaign object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST `https://pi.pardot.com/api/v5/objects/campaigns/1000/do/addTag`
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
    "objectType": "campaign",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from a Campaign object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/campaigns/1000/do/removeTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "tagId": 100
}
```

Example Response

Returns code `204 no content`.
