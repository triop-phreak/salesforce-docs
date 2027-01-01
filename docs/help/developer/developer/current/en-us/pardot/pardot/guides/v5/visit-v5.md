---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51567adf35e6d192e1d70de3926e4f073a5649205fdce53129ac0b7f41330808
title: Visit Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/visit-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/visit-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dabe282853048bc019a56a749134d67688bb593fc91273ea556d618dc61f2ee2
products:
  - Marketing Cloud Account Engagement
---
# Visit Object

Use visit resources to learn about a user visit to your website. Discover the user's Account Engagement ID, Google Analytics parameters, and other information.

The API to access the Visit object follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| **Operation** | **HTTP Verb** | **URL Format**                                              | **Ability Requirements**            |
| ------------- | ------------- | ----------------------------------------------------------- | ----------------------------------- |
| Read          | `GET`         | `https://pi.pardot.com/api/v5/objects/visits/<id>?<params>` | Prospect > Prospects > View ability |
| Query         | `GET`         | `https://pi.pardot.com/api/v5/objects/visits?<params>`      | Prospect > Prospects > View ability |

## Fields

### Read-Only Fields

| **Field**                | **Type**                   | **Description**                                                                                              |
| ------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `id`                     | Integer                    | ID of the object.                                                                                            |
| `visitorId`              | Integer                    | Account Engagement ID for the associated visitor.                                                            |
| `prospectId`             | Integer                    | Account Engagement ID for the associated prospect.                                                           |
| `visitorPageViewCount`   | Integer                    | Number of page views for this visit.                                                                         |
| `firstVisitorPageViewAt` | DateTime                   | Time of first page view for this visit; Time is reported in API user's preferred timezone.                   |
| `lastVisitorPageViewAt`  | DateTime                   | Time of last page view for this visit; Time is reported in API user's preferred timezone.                    |
| `durationInSeconds`      | Integer                    | Length of this visit.                                                                                        |
| `campaignParameter`      | String                     | Visit's campaign parameter utm_campaign from Google Analytics.                                               |
| `mediumParameter`        | String                     | Visit's medium parameter utm_medium from Google Analytics.                                                   |
| `sourceParameter`        | String                     | Visit's source parameter utm_source from Google Analytics.                                                   |
| `contentParameter`       | String                     | Visit's content parameter utm_content from Google Analytics.                                                 |
| `termParameter`          | String                     | Visit's term parameter utm_term from Google Analytics.                                                       |
| `createdAt`              | DateTime                   | Creation time of this object.                                                                                |
| `updatedAt`              | DateTime                   | Last updated time for the object.                                                                            |
| `prospect`               | [Prospect](https://developer.salesforce.com/docs/marketing/pardot/guide/prospect-v5.md) | Prospect object representing the prospect related to this object. See documentation for Prospect for fields. |

## Visit Read

Retrieve a single visit following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example request:

```bash
GET /api/v5/objects/visits/101?fields=id,visitorId,prospectId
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
    "prospectId": 239
}
```

## Visit Query

Retrieving a collection of visit follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`
- `prospectId`
- `createdAt`
- `updatedAt`

Example request:

```bash
GET /api/v5/objects/visits?fields=id,visitorId,prospectId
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
            "prospectId": 239
        }
    ]
}
```

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| **Parameter**                    | **Description**                                                                        |
|----------------------------------|----------------------------------------------------------------------------------------|
| `id`                             | Returns any visit where ID is equal to the given integer value.                        |
| `idList`                         | Returns any visit where ID is included in the given list of values.                    |
| `idGreaterThan`                  | Returns any visit where ID is greater than the specified value, non-inclusive.         |
| `idGreaterThanOrEqualTo`         | Returns any visit where ID is greater than or equal to the specified value.            |
| `idLessThan`                     | Returns any visit where ID is less than the specified value, non-inclusive.            |
| `idLessThanOrEqualTo`            | Returns any visit where ID is less than or equal to the specified value.               |
| `visitorId`                      | Returns any visit where VisitorId is equal to the given integer value.                 |
| `visitorIdGreaterThan`           | Returns any visit where VisitorId is greater than the specified value, non-inclusive.  |
| `visitorIdGreaterThanOrEqualTo`  | Returns any visit where VisitorId is greater than or equal to the specified value.     |
| `visitorIdLessThan`              | Returns any visit where VisitorId is less than the specified value, non-inclusive.     |
| `visitorIdLessThanOrEqualTo`     | Returns any visit where VisitorId is less than or equal to the specified value.        |
| `prospectId`                     | Returns any visit where ProspectId is equal to the given integer value.                |
| `prospectIdGreaterThan`          | Returns any visit where ProspectId is greater than the specified value, non-inclusive. |
| `prospectIdGreaterThanOrEqualTo` | Returns any visit where ProspectId is greater than or equal to the specified value.    |
| `prospectIdLessThan`             | Returns any visit where ProspectId is less than the specified value, non-inclusive.    |
| `prospectIdLessThanOrEqualTo`    | Returns any visit where ProspectId is less than or equal to the specified value.       |
| `createdAt`                      | Returns any visit where CreatedAt is equal to the given datetime value.                |
| `createdAtAfter`                 | Returns any visit where CreatedAt is after the given datetime value, non-inclusive.    |
| `createdAtAfterOrEqualTo`        | Returns any visit where CreatedAt is after or equal to the given datetime value.       |
| `createdAtBefore`                | Returns any visit where CreatedAt is before the given datetime value, non-inclusive.   |
| `createdAtBeforeOrEqualTo`       | Returns any visit where CreatedAt is before or equal to the given datetime value.      |
| `updatedAt`                      | Returns any visit where UpdatedAt is equal to the given datetime value.                |
| `updatedAtAfter`                 | Returns any visit where UpdatedAt is after the given datetime value, non-inclusive.    |
| `updatedAtAfterOrEqualTo`        | Returns any visit where UpdatedAt is after or equal to the given datetime value.       |
| `updatedAtBefore`                | Returns any visit where UpdatedAt is before the given datetime value, non-inclusive.   |
| `updatedAtBeforeOrEqualTo`       | Returns any visit where UpdatedAt is before or equal to the given datetime value.      |

Example request:

```bash
GET /api/v5/objects/visits?fields=id,visitorId&orderBy=id desc&idGreaterThan=100&idLessThan=200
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
            "visitorId": 344
        }
    ]
}
```
