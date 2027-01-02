---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85362155bc3fd6580d16610a80993728cf1df64666e4fdacf12e33d0465fb6c5
title: GET /platform/v1/ens-subscriptions-by-cb/{callbackId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getAllSubscriptionsForCallback.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_event_notification/getAllSubscriptionsForCallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e01196c03f33c5adba14c51afcc69983404d65650ee193add08735b2ce02002
products:
  - Marketing Cloud Engagement
---
# GET /platform/v1/ens-subscriptions-by-cb/{callbackId}

## Overview

Retrieves details for all subscriptions associated with a callback.

### URL Parameters



| Name           | Type   |              | Description                        |
| -------------- | ------ | ------------ | ---------------------------------- |
| **callbackId** | string | **Required** | Unique identifier of the callback. |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /platform/v1/ens-subscriptions-by-cb/65b885ab-c2b4-46fe-85d0-d6cb8be8057d
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Response

```js
HTTP/1.1 200 Success
[{
    "callbackId": "65b885ab-c2b4-46fe-85d0-d6cb8be8057d",
    "callbackName": "cbName",
    "url": "https://example.com/",
    "maxBatchSize": 1000,
    "subscriptionId": "d89c87c4-70f8-43d6-be1e-f01dce97fe4c",
    "subscriptionName": "subscriptionName",
    "eventCategoryTypes": ["TransactionalSendEvents.EmailNotSent",
    "TransactionalSendEvents.EmailSent"],
    "filters": ["definitionKey=12345"],
    "status": "active",
    "statusReason": ""
  },
{
    "callbackId": "65b885ab-c2b4-46fe-85d0-d6cb8be8057d",
    "callbackName": "cbName",
    "url": "https://example.com/",
    "maxBatchSize": 1000,
    "subscriptionId": "55afe59f-8d20-46fd-a2d1-ff01453abe90",
    "subscriptionName": "subscriptionName2",
    "eventCategoryTypes": ["TransactionalOpenEvents.EmailOpen",
    "TransactionalOpenEvents.EmailNotOpen"],
    "filters": ["definitionKey=12345"],
    "status": "active",
    "statusReason": ""
  }]
```

### HTTP Responses

| Response         | Reason                                  |
| ---------------- | --------------------------------------- |
| 200 Success      | Callback subscriptions retrieved.       |
| 400 Bad Request  | Invalid request                         |
| 403 Forbidden    | Failed to pass authorization.           |
| 404 Not Found    | Callback ID doesn’t exist for this MID. |
| 500 Server Error | Internal error                          |

## See Also

- [Event Notification Service](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens.html)
