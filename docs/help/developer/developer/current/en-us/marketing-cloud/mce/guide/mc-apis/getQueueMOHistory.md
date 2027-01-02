---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc3769938ec1ba89e23d7354411632ff2181fe0ca684acab772e79d6b2a49347
title: GET /sms/v1/queueMO/history/{tokenId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getQueueMOHistory.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/getQueueMOHistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 920df9116936d49ad2de2323d74b871a99770cbd7f24f5023f62aae13d890574
products:
  - Marketing Cloud Engagement
---
# GET /sms/v1/queueMO/history/{tokenId}

## Overview

Retrieves the tracking history of a queued MO.

### URL Parameters



| Name        | Type   |              | Description                         |
| ----------- | ------ | ------------ | ----------------------------------- |
| **tokenId** | string | **Required** | Token Id returned for the queued MO |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /sms/v1/queueMO/history/OXFoN2ZtT2xWazJLSFZkOVY3MGNZQTo3Njow
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
{
  "count": 5,
  "createDate": "2013-12-19T14:35:35.51",
  "status": "Active",
  "history": [
    {
      "type": "MT",
      "message": "Send your first name!",
      "date": "2013-12-19T14:35:35.51"
    },
    {
      "type": "MO",
      "message": "Anna",
      "date": "2013-12-19T14:36:36.04"
    },
    {
      "type": "MT",
      "message": "Text your ZIP code!",
      "date": "2013-12-19T14:36:36.6"
    },
    {
      "type": "MO",
      "message": "46202",
      "date": "2013-12-19T14:37:03.8"
    },
    {
      "type": "MT",
      "message": "Thanks!",
      "date": "2013-12-19T14:37:03.88"
    }
  ]
}
```
