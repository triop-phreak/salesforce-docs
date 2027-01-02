---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80495e22c23e3d25f44a753b527485c20cfda5a3ceccace7e72b1a8405f12b9f
title: GET /messaging/v1/email/seed-list-account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageReadAccountInfoForSeedList.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageReadAccountInfoForSeedList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d0d76bcb2047862310c70ed431f73446e5bacbde063dbf1f9fd926de402741f
products:
  - Marketing Cloud Engagement
---
# GET /messaging/v1/email/seed-list-account

## Overview

Reads account data for a seed-list. The MID is used from authentication. Returns the partner list and auto-seed options that are in place for the MID.

## Response

| **Status** | **Name**              | **Type** | **Description**                                                              |
| ---------- | --------------------- | -------- | ---------------------------------------------------------------------------- |
| 200        | &nbsp;                | &nbsp;   | Successful read of account data.                                             |
| &nbsp;     | autoSeedListID        | string   | A globally unique identifier (GUID).                                         |
| &nbsp;     | autoSeedListThreshold | integer  | The threshold for auto-seeding.                                              |
| &nbsp;     | autoSeedEnabled       | boolean  | A true or false value indicating if auto-seed is enabled.                    |
| &nbsp;     | autoSeedListName      | string   | The name of the seed-list.                                                   |
| 200        | &nbsp;                | &nbsp;   | Successful read but an empty response when there's no SeedListAccount entry. |

### Validation Failure Scenarios

| **HTTP Status** | **Description**                                     | **Notes**         |
| --------------- | --------------------------------------------------- | ----------------- |
| 400             | No active auto-seed-list mapping for the given MID. | Error code: 10000 |
| 429             | API rate limit throttling is preventing success.    | Yet to be added.  |

## Usage

### Example Request

```json
GET / messaging / v1 / email / seed - list - account
```

### Example Response

Data exists:

```js
200 OK
{
    "autoSeedListID": "f21cec40-0227-4e46-8a0e-a4223c0ec1ea",
    "autoSeedThreshold": 500000,
    "autoSeedEnabled": false,
    "autoSeedListName": "SeedListName"
}
```

No data exists:

```js
200 OK
{}
```

## Related Items

- [Seed-List in Rest Reference](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/routes.md#seed-list)
- [Seed-List Management API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageSeedListManagement.md)
