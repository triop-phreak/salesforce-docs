---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a54541143171801049c1e52df2d4b159682df02304d2b9f847b3931e4b9978c
title: GET /platform/v1/ens-subscriptions/{subscriptionId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getSubscription.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_event_notification/getSubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb1ec341610752e52a9b8fc7b28ba8ab34fe0b20ab019088fd6e3dfac6b99d5d
products:
  - Marketing Cloud Engagement
---
# GET /platform/v1/ens-subscriptions/{subscriptionId}

## Overview

Retrieves details for a subscription.

### URL Parameters



| Name               | Type   |              | Description                             |
| ------------------ | ------ | ------------ | --------------------------------------- |
| **subscriptionId** | string | **Required** | Unique identifier for the subscription. |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /platform/v1/ens-subscriptions/d89c87c4-70f8-43d6-be1e-f01dce97fe4c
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
    "subscriptionName": "subscriptionName",
    "eventCategoryTypes": ["TransactionalSendEvents.EmailNotSent",
    "TransactionalSendEvents.EmailSent"],
    "subscriptionId": "d89c87c4-70f8-43d6-be1e-f01dce97fe4c",
    "filters": ["definitionKey=12345"],
    "status": "active",
    "statusReason": "none"
}
```

### HTTP Responses

| Response         | Reason                              |
| ---------------- | ----------------------------------- |
| 200 Success      | Callback subscription is retrieved. |
| 400 Bad Request  | Invalid request                     |
| 403 Forbidden    | Failed to pass authorization.       |
| 404 Not Found    | Subscription ID doesn’t exist.      |
| 500 Server Error | Internal error                      |

## See Also

- [Event Notification Service](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens.html)
