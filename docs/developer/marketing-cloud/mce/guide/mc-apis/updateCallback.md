---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c183bf33805c08dc81289e370d5c71290534328f1467c7e5e88db32190be673c
title: PUT /platform/v1/ens-callbacks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updateCallback.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_event_notification/updateCallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b20eac26d962173544f36b111f29bf04b7e4771e8026246ff9853e68142757c
products:
  - Marketing Cloud Engagement
---
# PUT /platform/v1/ens-callbacks

## Overview

Updates a registered callback. It can take up to two minutes for callback changes to become active.

### JSON Parameters



| Name             | Type    |              | Description                                                    |
| ---------------- | ------- | ------------ | -------------------------------------------------------------- |
| **callbackName** | string  | **Required** | Name of the callback.                                          |
| **callbackId**   | string  | **Required** | Unique identifier of the callback.                             |
| **maxBatchSize** | integer |              | Must be at least 100 and no more than 1,000. Default is 1,000. |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
PUT /platform/v1/ens-callbacks
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

[{
  "callbackId": "65b885ab-c2b4-46fe-85d0-d6cb8be8057d",
  "callbackName": "cb1",
  "maxBatchSize": 1000
}]
```

### Example Response

```js
HTTP/1.1 200 OK
[{
  "callbackId": "65b885ab-c2b4-46fe-85d0-d6cb8be8057d",
  "callbackName": "cb1",
  "url": "https://example.com/",
  "maxBatchSize": 1000
}]
```

### HTTP Responses

| Response         | Reason                                                                              |
| ---------------- | ----------------------------------------------------------------------------------- |
| 200 OK           | Callback is updated. Review example response.                                       |
| 201 Created      | Callback is new. Response includes callbackId, callbackName, url, and maxBatchSize. |
| 304 No Change    | Callback already exists on the server.                                              |
| 400 Bad Request  | Unable to process the request.                                                      |
| 403 Forbidden    | Failed to pass authorization.                                                       |
| 404 Not Found    | Callback ID doesn’t exist for this MID.                                             |
| 500 Server Error | Internal error                                                                      |

## See Also

- [Event Notification Service](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens.html)
