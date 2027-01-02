---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfa936b017a06e5d8b50d216fd45f255b034f13b4babc5d2407eb3eaea9f195c
title: Opportunity Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/opportunity-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/opportunity-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 539824e3b20ded727e34507c5d9447817ff944d935cda6c4a2cf13f32e85d3ca
products:
  - Marketing Cloud Account Engagement
---
# Opportunity Object

When you create a Salesforce opportunity with a contact role that’s associated with an Account Engagement prospect, we create a read-only opportunity in Account Engagement. To use Account Engagement opportunities, first set up the Account Engagement-Salesforce connector. Learn more about opportunities in [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_opportunities_no_crm.htm).

The API to access the Opportunity object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                         | **Ability Requirements**                                                       |
| ------------- | ------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/opportunities?<params>`          | Prospect > Opportunities > View                                                |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/opportunities/<id>?<params>`     | Prospect > Opportunities > View                                                |
| Add Tag       | `POST`        | `https://pi.pardot.com/api/v5/objects/opportunities/<id>/do/addTag`    | Prospect > Opportunities > Create AND Marketing > Segmentation > Tags > Create |
| Remove Tag    | `POST`        | `https://pi.pardot.com/api/v5/objects/opportunities/<id>/do/removeTag` | Prospect > Opportunities > Create AND Marketing > Segmentation > Tags > Create |

## Fields

### Read-Only Fields

| **Field**      | **Type**                   | **Description**                                                                                                                                                                                                      |
| -------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `campaignId`   | Integer                    | Account Engagement ID of the campaign associated with this opportunity. Information about an opportunity's campaign association can be returned using the `Campaign` relationship.                                   |
| `closedAt`     | DateTime                   | The opportunity's closed date. When left blank, the Closed Date field in Account Engagement isn’t set, even when the opportunity's stage, status, or probability are set to indicate that the opportunity is closed. |
| `createdAt`    | DateTime                   | Time opportunity is created in Account Engagement; Time is reported in API user's preferred timezone.                                                                                                                |
| `createdById`  | Integer                    | ID of the user who created this object.                                                                                                                                                                              |
| `id`           | Integer                    | Account Engagement ID for this opportunity.                                                                                                                                                                          |
| `name`         | String                     | The opportunity's name                                                                                                                                                                                               |
| `probability`  | Integer                    | The opportunity's probability. Must be a positive numeric value from 0 through 100, inclusive.                                                                                                                       |
| `salesforceId` | String                     | The ID of the associated opportunity in Salesforce.                                                                                                                                                                  |
| `stage`        | String                     | The opportunity's stage.                                                                                                                                                                                             |
| `status`       | String                     | The opportunity's status. Status must be either won, lost, or open.                                                                                                                                                  |
| `type`         | String                     | The opportunity's type.                                                                                                                                                                                              |
| `updatedAt`    | DateTime                   | Last time opportunity was updated in Account Engagement; Time is reported in API user's preferred timezone.                                                                                                          |
| `updatedById`  | Integer                    | ID of the user who last updated this object.                                                                                                                                                                         |
| `value`        | Float                      | The opportunity's value. Must be a positive numeric value.                                                                                                                                                           |
| `createdBy`    | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who created this object. See documentation for User for fields.                                                                                                                    |
| `updatedBy`    | [User](https://developer.salesforce.com/docs/marketing/pardot/guide/user-v5.md)         | User object representing the user who last updated this object. See documentation for User for fields.                                                                                                               |
| `campaign`     | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md) | Campaign object representing the campaign that was set on Create. See documentation for Campaign for fields.                                                                                                         |

## Opportunity Read

Retrieve a single opportunity following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/opportunities/10000?fields=id,campaignId,name,value,probability,salesforceId,type,stage,status,closedAt,createdAt,updatedAt,createdById,updatedById HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 10000,
    "campaignId": 20000,
    "closedAt": "2020-11-30T09:17:44-08:00",
    "createdAt": "2020-11-26T09:17:44-08:00",
    "createdById": null,
    "name": "Daniel, Jones and Greenfelder",
    "probability": 60,
    "salesforceId": null,
    "stage": "Closed Won",
    "status": "Won",
    "type": "",
    "updatedAt": "2021-05-23T12:03:42-07:00",
    "updatedById": 50000,
    "value": 3000
}
```

## Opportunity Query

Retrieve a collection of opportunities following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/opportunities?fields=id,campaignId,name,value,probability,salesforceId,type,stage,status,closedAt,createdAt,updatedAt,createdById,updatedById HTTP/1.1
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
"values": [
        {
            "id": 10000,
            "campaignId": 2003,
            "closedAt": "2020-11-27T21:00:00-08:00",
            "createdAt": "2020-11-28T09:17:44-08:00",
            "createdById": null,
            "name": "Flatley, O'Conner and DuBuque",
            "probability": 10,
            "salesforceId": null,
            "stage": "Closed Won",
            "status": "Won",
            "type": "",
            "updatedAt": "2021-05-22T21:58:11-07:00",
            "updatedById": 5000,
            "value": 3000
        },
        {
            "id": 10001,
            "campaignId": 2000,
            "closedAt": "2020-11-30T09:17:44-08:00",
            "createdAt": "2020-11-26T09:17:44-08:00",
            "createdById": null,
            "name": "Daniel, Jones and Greenfelder",
            "probability": 60,
            "salesforceId": null,
            "stage": "Closed Won",
            "status": "Won",
            "type": "",
            "updatedAt": "2021-05-23T12:03:42-07:00",
            "updatedById": 5000,
            "value": 3000
        }
    ]
}
```

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `updatedAt`
- `createdAt`
- `closedAt`

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**              | **Description**                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `id`                       | Returns any opportunities where ID is equal to the given integer value.                      |
| `idList`                   | Returns any opportunities where ID is included in the given list of values.                  |
| `idGreaterThan`            | Returns any opportunities where ID is greater than the specified value, non-inclusive.       |
| `idGreaterThanOrEqualTo`   | Returns any opportunities where ID is greater than or equal to the specified value.          |
| `idLessThan`               | Returns any opportunities where ID is less than the specified value, non-inclusive.          |
| `idLessThanOrEqualTo`      | Returns any opportunities where ID is less than or equal to the specified value.             |
| `createdAt`                | Returns any opportunities where CreatedAt is equal to the given datetime value.              |
| `createdAtAfter`           | Returns any opportunities where CreatedAt is after the given datetime value, non-inclusive.  |
| `createdAtAfterOrEqualTo`  | Returns any opportunities where CreatedAt is after or equal to the given datetime value.     |
| `createdAtBefore`          | Returns any opportunities where CreatedAt is before the given datetime value, non-inclusive. |
| `createdAtBeforeOrEqualTo` | Returns any opportunities where CreatedAt is before or equal to the given datetime value.    |
| `updatedAt`                | Returns any opportunities where UpdatedAt is equal to the given datetime value.              |
| `updatedAtAfter`           | Returns any opportunities where UpdatedAt is after the given datetime value, non-inclusive.  |
| `updatedAtAfterOrEqualTo`  | Returns any opportunities where UpdatedAt is after or equal to the given datetime value.     |
| `updatedAtBefore`          | Returns any opportunities where UpdatedAt is before the given datetime value, non-inclusive. |
| `updatedAtBeforeOrEqualTo` | Returns any opportunities where UpdatedAt is before or equal to the given datetime value.    |
| `closedAt`                 | Returns any opportunities where closedAt is equal to the given datetime value.               |
| `closedAtAfter`            | Returns any opportunities where closedAt is after the given datetime value, non-inclusive.   |
| `closedAtAfterOrEqualTo`   | Returns any opportunities where closedAt is after or equal to the given datetime value.      |
| `closedAtBefore`           | Returns any opportunities where closedAt is before the given datetime value, non-inclusive.  |
| `closedAtBeforeOrEqualTo`  | Returns any opportunities where closedAt is before or equal to the given datetime value.     |

## Add Tag

Adds a [Tag](https://developer.salesforce.com/docs/marketing/pardot/guide/tag-v5.md) to the Opportunity object, which creates a [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md).

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/opportunities/1000/do/addTag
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
    "objectType": "opportunity",
    "tagId": 100
}
```

## Remove Tag

Remove a tag from an Opportunity object. When you remove a tag, the associated [TaggedObject](https://developer.salesforce.com/docs/marketing/pardot/guide/tagged-object-v5.md) record is deleted.

Example Request

```bash
POST https://pi.pardot.com/api/v5/objects/opportunities/1000/do/removeTag
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json

{
    "tagId": 100
}
```

Example Response

Returns code `204 no content`.
