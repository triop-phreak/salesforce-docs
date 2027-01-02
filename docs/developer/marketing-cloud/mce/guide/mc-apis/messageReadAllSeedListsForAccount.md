---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d9c91c1f88513067da29c355b5f1678d66c12c967bd53f722d2d2327dc5241b
title: GET /messaging/v1/email/seed-lists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageReadAllSeedListsForAccount.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageReadAllSeedListsForAccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22b02f2610bf91f4c88a01356c88c130ee7f2354eb5bbada335cf92c8b5465d4
products:
  - Marketing Cloud Engagement
---
# GET /messaging/v1/email/seed-lists

## Overview

Read all seed lists for an account. The MID and partner appId are used from authentication. The View user permission is required.

## Response

| **Status** | **Name** | **Type**        | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | **Description**                                                                               |
| ---------- | -------- | --------------- | --------------- | -------- | -------- | -------- | --------------------------------------------------------------------------------------------- |
| 200        | &nbsp;   | &nbsp;          | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | Successful response indicating the request passed validations.                                |
| &nbsp;     | count    | integer         | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | The count of seed-lists.                                                                      |
| &nbsp;     | page     | integer         | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | The page number.                                                                              |
| &nbsp;     | pageSize | integer         | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | The maximum of seed-lists allowed on a page under the current pagination settings.            |
| &nbsp;     | links    | object          | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | An object containing relevant links as name\:value pairs, the values are objects.             |
| &nbsp;     | &nbsp;   | &nbsp;          | **Name**        | **Type** | &nbsp;   | &nbsp;   | &nbsp;                                                                                        |
| &nbsp;     | &nbsp;   | &nbsp;          | self            | object   | &nbsp;   | &nbsp;   | The name `self` is a default object name, with the nested object.                             |
| &nbsp;     | &nbsp;   | &nbsp;          | &nbsp;          | &nbsp;   | **Name** | **Type** | &nbsp;                                                                                        |
| &nbsp;     | &nbsp;   | &nbsp;          | &nbsp;          | &nbsp;   | href     | string   | The string value is the path of the calling url.                                              |
| &nbsp;     | items    | list of objects | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | The container for the `items`.                                                                |
| &nbsp;     | &nbsp;   | &nbsp;          | **Name**        | **Type** | &nbsp;   | &nbsp;   | &nbsp;                                                                                        |
| &nbsp;     | &nbsp;   | &nbsp;          | id              | string   | &nbsp;   | &nbsp;   | A globally unique identifier (GUID).                                                          |
| &nbsp;     | &nbsp;   | &nbsp;          | name            | string   | &nbsp;   | &nbsp;   | The name of a seed-list, assigned at creation or update.                                      |
| &nbsp;     | &nbsp;   | &nbsp;          | description     | string   | &nbsp;   | &nbsp;   | The description of a seed-list, assigned at creation or update.                               |
| &nbsp;     | &nbsp;   | &nbsp;          | activeSeedCount | integer  | &nbsp;   | &nbsp;   | The count of seeds (email addresses) in the seed-list.                                        |
| 200        | &nbsp;   | &nbsp;          | &nbsp;          | &nbsp;   | &nbsp;   | &nbsp;   | Successful response but with an empty object, indicating no seed-lists for the partner appID. |

### Validation Failure Scenarios

| **HTTP Status** | **Description**                                  |
| --------------- | ------------------------------------------------ |
| 429             | API rate limit throttling is preventing success. |

## Usage

### Example Request

```url
GET /messaging/v1/email/seed-lists
```

### Example Responses

Data exists:

```json
200 OK
{
    "count": 3,
    "page": 1,
    "pageSize": 50,
    "links": {
        "self": {
            "href": "/v1/email/seed-lists"
        }
    "items":[
        {
            "id": "fb9a8b12-a088-4999-b9ce-f8cd3fe06386",
            "name": "seedList1Name1",
            "description": "A description of seedList1Name1",
            "activeSeedCount": 20
        },
        {
            "id": "3b379c49-c01a-4fb4-a5dc-13a63c735c1d",
            "name": "seedList1Name2",
            "description": "some description2",
            "activeSeedCount": 2
        },
        {
            "id": "20e173cd-12aa-45e5-bd1f-b425730f39c6",
            "name": "seedList1Name2",
            "description": "some description2",
            "activeSeedCount": 0
        }
    ]
}
```

No data exists:

```json
200 OK
{}
```

## Related Items

- [Seed-List in Rest Reference](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/routes.md#seed-list)
- [Seed-List Management API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageSeedListManagement.md)
