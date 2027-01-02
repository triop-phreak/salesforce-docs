---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2ac4bd1c97650704f8d8abe4babad94fdf2b0f646dd20e7c1031fe99b03f680
title: GET /platform/v1/ens-callbacks/{callbackId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getCallback.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_event_notification/getCallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21345b887ccb55955618650959ec2c979cc0dce72c558b0ced7cc20d3bed6589
products:
  - Marketing Cloud Engagement
---
# GET /platform/v1/ens-callbacks/{callbackId}

## Overview

Retrieves details about a registered callback.

### URL Parameters



| Name           | Type   |              | Description                        |
| -------------- | ------ | ------------ | ---------------------------------- |
| **callbackId** | string | **Required** | Unique identifier of the callback. |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /platform/v1/ens-callbacks/65b885ab-c2b4-46fe-85d0-d6cb8be8057d
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Response

```js
HTTP/1.1 200 Success
{
  "callbackId": "65b885ab-c2b4-46fe-85d0-d6cb8be8057d",
  "callbackName": "cb1",
  "url": "https://example.com/",
  "maxBatchSize": 1000,
  "status": "verified",
  "statusReason": "none"
}
```

### HTTP Responses

| Response        | Reason                                       |
| --------------- | -------------------------------------------- |
| 200 Success     | Callback retrieved. Review example response. |
| 400 Bad Request | Unable to process the request.               |
| 403 Forbidden   | Failed to pass authorization.                |
| 404 Not Found   | Callback ID doesn't exist.                   |

## See Also

- [Event Notification Service](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens.html)
