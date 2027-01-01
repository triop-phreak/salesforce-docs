---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc5c357beec3a926fc00aeee2e8b6451b5bad6f078b91c054dee42d125e700ee
title: Visitor Page View Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/visitor-page-view-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/visitor-page-view-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dd994b98a935490ef0fcb0bef3fb8a35bd8592bad2646d3d176f55568154355
products:
  - Marketing Cloud Account Engagement
---
# Visitor Page View Object

Use visitor page view resources to learn about page views on your website.

The API to access the Visitor Page View object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                                          | **Ability Requirements**            |
| ------------- | ------------- | ----------------------------------------------------------------------- | ----------------------------------- |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/visitor-page-views/<id>?<params>` | Prospect > Prospects > View ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/visitor-page-views?<params>`      | Prospect > Prospects > View ability |

## Fields

### Read-Only Fields

| **Field**           | **Type**                   | **Description**                                                                                              |
|---------------------|----------------------------|--------------------------------------------------------------------------------------------------------------|
| `id`                | Integer                    | ID of the object.                                                                                            |
| `url`               | String                     | Page view URL.                                                                                               |
| `title`             | String                     | Page title.                                                                                                  |
| `visitorId`         | Integer                    | Account Engagement ID for the associated visitor.                                                            |
| `campaignId`        | Integer                    | Account Engagement ID for the associated campaign.                                                           |
| `visitId`           | Integer                    | Account Engagement ID for the associated visit.                                                              |
| `durationInSeconds` | Integer                    | Length of this page view.                                                                                    |
| `salesforceId`      | String                     | Salesforce Id of the object.                                                                                 |
| `createdAt`         | DateTime                   | Creation time of this object.                                                                                |
| `campaign`          | [Campaign](https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.md) | Campaign object representing the campaign related to this object. See documentation for Campaign for fields. |
| `visit`             | [Visit](https://developer.salesforce.com/docs/marketing/pardot/guide/visit-v5.md)       | Visit object representing the visit related to this object. See documentation for Visit for fields.          |

## Visitor Page View Read

Retrieve a single visitor page view following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/visitor-page-views/101?fields=id,visitorId,campaignId
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```json
HTTP/1.1 200 OK
Content-Type: application/json
{
    "id": 101,
    "visitorId": 344,
    "campaignId": 239
}
```

## Visitor Page View Query

Retrieving a collection of visitor page view follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `createdAt`
- `visitorId`
- `visitId`

Example request:

```bash
GET /api/v5/objects/visitor-page-views?fields=id,visitorId,campaignId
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
            "visitorId": 344,
            "campaignId": 239
        }
    ]
}
```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**                   | **Description**                                                                                   |
|---------------------------------|---------------------------------------------------------------------------------------------------|
| `id`                            | Returns any visitor page view where ID is equal to the given integer value.                       |
| `idList`                        | Returns any visitor page view where ID is included in the given list of values.                   |
| `idGreaterThan`                 | Returns any visitor page view where ID is greater than the specified value, non-inclusive.        |
| `idGreaterThanOrEqualTo`        | Returns any visitor page view where ID is greater than or equal to the specified value.           |
| `idLessThan`                    | Returns any visitor page view where ID is less than the specified value, non-inclusive.           |
| `idLessThanOrEqualTo`           | Returns any visitor page view where ID is less than or equal to the specified value.              |
| `visitorId`                     | Returns any visitor page view where VisitorId is equal to the given integer value.                |
| `visitorIdGreaterThan`          | Returns any visitor page view where VisitorId is greater than the specified value, non-inclusive. |
| `visitorIdGreaterThanOrEqualTo` | Returns any visitor page view where VisitorId is greater than or equal to the specified value.    |
| `visitorIdLessThan`             | Returns any visitor page view where VisitorId is less than the specified value, non-inclusive.    |
| `visitorIdLessThanOrEqualTo`    | Returns any visitor page view where VisitorId is less than or equal to the specified value.       |
| `visitId`                       | Returns any visitor page view where VisitId is equal to the given integer value.                  |
| `visitIdGreaterThan`            | Returns any visitor page view where VisitId is greater than the specified value, non-inclusive.   |
| `visitIdGreaterThanOrEqualTo`   | Returns any visitor page view where VisitId is greater than or equal to the specified value.      |
| `visitIdLessThan`               | Returns any visitor page view where VisitId is less than the specified value, non-inclusive.      |
| `visitIdLessThanOrEqualTo`      | Returns any visitor page view where VisitId is less than or equal to the specified value.         |
| `createdAt`                     | Returns any visitor page view where CreatedAt is equal to the given datetime value.               |
| `createdAtAfter`                | Returns any visitor page view where CreatedAt is after the given datetime value, non-inclusive.   |
| `createdAtAfterOrEqualTo`       | Returns any visitor page view where CreatedAt is after or equal to the given datetime value.      |
| `createdAtBefore`               | Returns any visitor page view where CreatedAt is before the given datetime value, non-inclusive.  |
| `createdAtBeforeOrEqualTo`      | Returns any visitor page view where CreatedAt is before or equal to the given datetime value.     |

Example request:

```
GET /api/v5/objects/visitor-page-views?fields=id,visitorId&orderBy=id desc&idGreaterThan=100&idLessThan=200
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example response:

```
HTTP/1.1 200 OK
Content-Type: application/json
{
    "values": [
        {
            "id": 101,
            "visitorId": 344
        }
    ]
}
```
