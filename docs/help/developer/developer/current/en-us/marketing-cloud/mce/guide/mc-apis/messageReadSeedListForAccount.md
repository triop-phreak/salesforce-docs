---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82a110fec3def955037783010b9a8351b1abe4c82439e80df77158be5b9c11aa
title: GET /messaging/v1/email/seed-lists/{id}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageReadSeedListForAccount.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageReadSeedListForAccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c94390faced327289fb9631131f45247a664162892d63705006443dfb72552ee
products:
  - Marketing Cloud Engagement
---
# GET /messaging/v1/email/seed-lists/{id}

## Overview

Read a single seed list for an account. The MID and partner appId is used from authentication. Ensure the MID is activated for MCSeedList. This query verifies that the seed-list GUID
given as the value for `id` belongs to the appID. If so, it returns the active seed-list for the `id`.

## Response

| **Status** | **Name**    | **Type**        | &nbsp;   | &nbsp;   | **Description**                                                                                      |
| ---------- | ----------- | --------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------- |
| 200        | &nbsp;      | &nbsp;          | &nbsp;   | &nbsp;   | Successful response indicating the request passed validations                                        |
| &nbsp;     | id          | string          | &nbsp;   | &nbsp;   | The globally unique id (GUID) assigned inception.                                                    |
| &nbsp;     | name        | string          | &nbsp;   | &nbsp;   | The description given at creation or update.                                                         |
| &nbsp;     | description | string          | &nbsp;   | &nbsp;   | The description of the seed-list given at creation or update.                                        |
| &nbsp;     | seeds       | list of objects | &nbsp;   | &nbsp;   | The objects in the list each consist of a single name\:value pair.                                   |
| &nbsp;     | &nbsp;      | &nbsp;          | **Name** | **Type** | &nbsp;                                                                                               |
| &nbsp;     | &nbsp;      | &nbsp;          | email    | string   | An email address.                                                                                    |
| 200        | &nbsp;      | &nbsp;          | &nbsp;   | &nbsp;   | Successful response but with an empty object, indicating no active seed-lists for the partner appID. |

### Validation Failure Scenarios

| **HTTP Status** | **Description**                                  |
| --------------- | ------------------------------------------------ |
| 401             | Seed-list doesn't belong to the partner appID.   |
| 429             | API rate limit throttling is preventing success. |

## Usage

### Example Request

```url
GET /messaging/v1/email/seed-lists/{id}
```

### Example Responses

Data exists:

```json
200 OK
{
    "id": "fb9a8b12-a088-4999-b9ce-f8cd3fe06386",
    "name": "seedList1Name",
    "description": "Seed list description",
    "seeds": [
        {"email": "address1@example.com"},
        {"email": "address2@example.com"},
        {"email": "address3@example.com"}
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
