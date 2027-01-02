---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65c1650443f8818d12c6d26fd4e7f2085039f754e3849e5de1be2940746495f3
title: External Activity Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/v5/external-activities-v5.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/external-activities-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe514d993da44d9720ab41f5bdd1c29213c6c61d205c96ea613e0d043b3d954d
products:
  - Marketing Cloud Account Engagement
---
# External Activity Object

External activity helps marketers use all of their prospect engagement to drive their marketing automations. There are two main components to external activity: an extension, which represents an integration, and the activity type, which is the type of engagement that can be submitted. For example, an extension can be an integration with Zoom, and the activity type can be registered for call and attended call.

The API to create External Activities follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md).

## Supported Operations

| Operation | HTTP Verb | URL Format                                                       | Ability Requirements                  | Notes                                                                                                                                                  |
| --------- | --------- | ---------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Create    | `POST`    | `https://pi.pardot.com/api/v5/external-activities`               | Prospect > External Activity > Create | Requires completion of [External Activities implementation steps](https://help.salesforce.com/s/articleView?id=sf.pardot_external_activity_parent.htm) |
| Read      | `GET`     | `https://pi.pardot.com/api/v5/external-activities/<id>?<params>` | Prospect > External Activity > View   | Requires completion of [External Activities implementation steps](https://help.salesforce.com/s/articleView?id=sf.pardot_external_activity_parent.htm) |
| Query     | `GET`     | `https://pi.pardot.com/api/v5/external-activities`               | Prospect > External Activity > View   | Requires completion of [External Activities implementation steps](https://help.salesforce.com/s/articleView?id=sf.pardot_external_activity_parent.htm) |

## Fields

### Required Editable Fields

| Field       | Type   | Description                                                                                                                                                                               |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `extension` | String | Name of the extension for this activity.                                                                                                                                                  |
| `type`      | String | The type of external activity for this record. It must be a value from one of the registered types in the account.                                                                        |
| `email`     | String | The email address of the prospect related to this external activity. If there are multiple prospects with the specified email address, the one with the most recent activity is selected. |
| `value`     | String | Any string value related to this activity. This value isn’t checked and can be any value. The value can be 100 characters or less.                                                        |

### Optional Editable Fields

| Field          | Type     | Description                                                                                                                                                                                                                |
| -------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activityDate` | Datetime | The date the external activity happened. It can be used by the user to backdate the activity. If not specified, then the current date is used. Must be in ISO8601 format with offset. Example: `2021-01-01T11:08:00+00:00` |

## External Activity Create

Create an external activity with the specified fields. If no value specified for `activityDate` the current time is used.

### Example

```json
POST /api/v5/external-activities
Host: pi.pardot.com
Authorization: Bearer <access-token>
Content-Type: application/json
{
    "extension": "Your Event",
    "type": "Attended",
    "email": "jdoe@example.com",
    "value": "any value",
    "activityDate": "2021-01-01T11:08:00-04:00"
}
```

### Response

```
HTTP/1.1 202 Accepted
```

## External Activity Read

Retrieve a single external activity object following the conventions described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#read-using-get).

Example Request

```
GET api/v5/objects/external-activities/2000?fields=id,extension,extensionSalesforceId,type,typeSalesforceId,prospectId,value,activityDate,createdAt,createdById
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "activityDate": "2021-12-10T11:52:49-08:00",
  "createdAt": "2021-12-10T11:52:53-08:00",
  "createdById": 1000,
  "extension": "Zoom",
  "extensionSalesforceId": "XXXXX62AA",
  "id": 2000,
  "prospectId": 800026,
  "type": "Zoom registered",
  "typeSalesforceId": "XXXXXBYAQ",
  "value": "zoom_registered"
}
```

## External Activity Query

Retrieving a collection of external activities follows the conventions described in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

Example Request

```
GET api/v5/objects/external-activities?fields=id,extension,extensionSalesforceId,type,typeSalesforceId,prospectId,value,activityDate,createdAt,createdById
Host: pi.pardot.com
Authorization: Bearer <access-token>
```

Example Response

```json
{
  "nextPageToken": null,
  "nextPageUrl": null,
  "values": [
    {
      "activityDate": "2021-12-10T11:52:49-08:00",
      "createdAt": "2021-12-10T11:52:51-08:00",
      "createdById": 1000,
      "extension": "Zoom",
      "extensionSalesforceId": "XXXXXXX62AA",
      "id": 1,
      "prospectId": 800024,
      "type": "Zoom attended",
      "typeSalesforceId": "XXXXXXX6YAA",
      "value": "zoom_attended"
    },
    {
      "activityDate": "2021-12-10T11:52:49-08:00",
      "createdAt": "2021-12-10T11:52:53-08:00",
      "createdById": 1000,
      "extension": "Zoom",
      "extensionSalesforceId": "XXXXXXX62AA",
      "id": 2,
      "prospectId": 800026,
      "type": "Zoom registered",
      "typeSalesforceId": "XXXXXXXBYAQ",
      "value": "zoom_registered"
    }
  ]
}
```

### Sortable Fields

When executing a query, the following fields can be specified in the `orderBy` parameter. See the conventions for query described in the [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get).

- `id`

### Filtering Results

When executing a query, the following parameters can be used to filter the returned results. These parameters can be specified in the request along with any shared parameters defined in [Version 5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.md#query-using-get). When specifying more than one parameter, all parameters must match the record in order for it to be returned in the results.

| Parameter                     | Description                                                                                           |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| `id`                          | Returns any external activity where `id` is equal to the given integer value.                         |
| `idList`                      | Returns any external activity where `id` is included in the given list of values.                     |
| `idGreaterThan`               | Returns any external activity where `id` is greater than the specified value, non-inclusive.          |
| `idGreaterThanOrEqualTo`      | Returns any external activity where `id` is greater than or equal to the specified value.             |
| `idLessThan`                  | Returns any external activity where `id` is less than the specified value, non-inclusive.             |
| `idLessThanOrEqualTo`         | Returns any external activity where `id` is less than or equal to the specified value.                |
| `createdAt`                   | Returns any external activity where `createdAt` is equal to the given datetime value.                 |
| `createdAtAfter`              | Returns any external activity where `createdAt` is after the given datetime value, non-inclusive.     |
| `createdAtAfterOrEqualTo`     | Returns any external activity where `createdAt` is after or equal to the given datetime value.        |
| `createdAtBefore`             | Returns any external activity where `createdAt` is before the given datetime value, non-inclusive.    |
| `createdAtBeforeOrEqualTo`    | Returns any external activity where `createdAt` is before or equal to the given datetime value.       |
| `activityDate`                | Returns any external activity where `activityDate` is equal to the given datetime value.              |
| `activityDateAfter`           | Returns any external activity where `activityDate` is after the given datetime value, non-inclusive.  |
| `activityDateAfterOrEqualTo`  | Returns any external activity where `activityDate` is after or equal to the given datetime value.     |
| `activityDateBefore`          | Returns any external activity where `activityDate` is before the given datetime value, non-inclusive. |
| `activityDateBeforeOrEqualTo` | Returns any external activity where `activityDate` is before or equal to the given datetime value.    |

## Limits

The External Activity API is subject to its own limits governing daily requests, concurrent requests, and requests per minute. All External Activity API requests count against the limits defined for the External Activity API and don’t consume any standard Account Engagement API daily request or concurrency limits. All Account Engagement editions have the same limit of 200 requests per minute. Any request that exceeds this limit receives a `429 Too Many Requests` response until the next minute.

| Edition  | Daily External Activity Requests | Concurrent Requests | Requests Per Minute |
| -------- | -------------------------------- | ------------------- | ------------------- |
| Plus     | `50,000`                         | `5`                 | `200`               |
| Advanced | `100,000`                        | `5`                 | `200`               |
| Premium  | `100,000`                        | `5`                 | `200`               |
