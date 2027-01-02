---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4209cb84bcd718efcb20ad56813a83f9f5b1150a845b89772c11844eb0d8ccd
title: GET /sms/v1/messageContact/{messageId}/history/{tokenId}/mobileNumber/{mobileNumber}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getMessageContactHistory.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/getMessageContactHistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef455a32ae5f75aabddcb6f101be94b6a5bc293185dc8aa85c5a972f2ec7a551
products:
  - Marketing Cloud Engagement
---
# GET /sms/v1/messageContact/{messageId}/history/{tokenId}/mobileNumber/{mobileNumber}

## Overview

Retrieves the last message sent to a mobile number.

### URL Parameters



| Name             | Type   |              | Description                                |
| ---------------- | ------ | ------------ | ------------------------------------------ |
| **messageId**    | string | **Required** | Message Id provided for the messageContact |
| **tokenId**      | string | **Required** | Token Id returned for the messageContact   |
| **mobileNumber** | string | **Required** | Mobile number for the messageContact       |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /sms/v1/messageContact/MTA3ODo3ODow/history/MENqMHZHV2x3a0M1dG1iOHVnam9LZzo3OTow/mobileNumber/1120816001
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
{
  "count": 1,
  "createDate": "2017-12-19T14:35:35.51",
  "status": "Active",
  "history": [
    {
      "type": "MT",
      "message": "Send your first name!",
      "date": "2013-12-19T14:35:35.51"
    }
  ]
}
```
