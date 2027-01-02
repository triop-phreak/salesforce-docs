---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3badd405b6294d7f192d1227a26fcf56424e66a8feb3d71f3ee5752395f310ce
title: GET /sms/v1/queueMO/deliveries/{tokenId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getQueueMODelivery.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/getQueueMODelivery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56213ddfadae0ad586dc527ab8ff50b18f574368cf42c99b275668818bb60277
products:
  - Marketing Cloud Engagement
---
# GET /sms/v1/queueMO/deliveries/{tokenId}

## Overview

Retrieves the delivery status of a queued MO.

### URL Parameters



| Name        | Type   |              | Description                         |
| ----------- | ------ | ------------ | ----------------------------------- |
| **tokenId** | string | **Required** | Token Id returned for the queued MO |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /sms/v1/queueMO/deliveries/OXFoN2ZtT2xWazJLSFZkOVY3MGNZQTo3Njow
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
{
  "tracking": [
    {
      "mobileNumber": "15555555555",
      "statusCode": "200",
      "message": "Carrier Success"
    }
  ]
}
```
