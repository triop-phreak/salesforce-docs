---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc70f61d90c20b49c6d8d6b8d5b7243c51c13743fdd53cf471a6456ccece4337
title: POST /messaging/v1/email/seed-lists/
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageCreateSeedList.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageCreateSeedList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: defddbc2edad734c2c7db1854213c31d6ba17da71584a427012fab9a065641f8
products:
  - Marketing Cloud Engagement
---
# POST /messaging/v1/email/seed-lists/

## Overview

Creates a seed-list for an account. The MID and Partner AppId is used from authentication. There's a retention period of 60 days for the seed-list. To stay active, update seed lists every 30 days, even when they're unchanged. An account can have 20 seed-lists, and each seed-list is allowed 500 `seeds`.

## JSON Parameters

| **Name**    | **Type**         | &nbsp;   | &nbsp;   | &nbsp;   | **Description**                                                                   |
| ----------- | ---------------- | -------- | -------- | -------- | --------------------------------------------------------------------------------- |
| name        | string           | &nbsp;   | &nbsp;   | Required | Names the seed-list to be created.                                                |
| description | string           | &nbsp;   | &nbsp;   | &nbsp;   | If the name doesn't fully describe the seed-list, a description is provided.      |
| seeds       | array of objects | &nbsp;   | &nbsp;   | Required | Holds a list of objects, each containing a single name\:value pair.               |
| &nbsp;      | &nbsp;           | **Name** | **Type** | &nbsp;   | &nbsp;                                                                            |
| &nbsp;      | &nbsp;           | email    | string   | Required | Each record, up to and including 500, contains a valid email address of the seed. |

## Response

| **Status** | **Name** | **Type** | **Description**                     |
| ---------- | -------- | -------- | ----------------------------------- |
| 201        | &nbsp;   | &nbsp;   | Successful creation of a seed list  |
| &nbsp;     | id       | string   | A globally unique identifier (GUID) |

### Validation Failure Scenarios

| **HTTP Status** | **Description**                                        |
| --------------- | ------------------------------------------------------ |
| 400             | The proposed seed-list `name` exists already.          |
| 400             | Partner App has 20 active seed-lists.                  |
| 400             | The request has more than 500 seeds                    |
| 400             | The seed-list `name` is longer than 128 characters.    |
| 400             | An email address under `seeds` is incorrect in format. |
| 401             | The request comes from an invalid partner app.         |
| 429             | API rate limit throttling is preventing success.       |

## Usage

### Example Request

```json
POST / messaging / v1 / email / seed -
  lists /
    {
      "name": "seedList1Name",
      "description": "some description",
      "seeds": [
        { "email": "address1@example.com" },
        { "email": "address2@example.com" },
        { "email": "address3@example.com" }
      ]
    }
```

### Example Response

```json
201 Created
{
   "id": "20e173cd-12aa-45e5-bd1f-b425730f39c6"
}
```

## Related Items

- [Seed-List in Rest Reference](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/routes.md#seed-list)
- [Seed-List Management API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageSeedListManagement.md)
