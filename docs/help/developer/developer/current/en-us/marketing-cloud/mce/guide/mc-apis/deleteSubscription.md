---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66c5ed972159c03bcf75b428c30339908382bd17bf71416ab231af4f08f8ea19
title: DELETE /platform/v1/ens-subscriptions/{subscriptionId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteSubscription.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_event_notification/deleteSubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13672c973722e77d1515650a2737b964220eb26df2946957a8cf88c1a9fe581f
products:
  - Marketing Cloud Engagement
---
# DELETE /platform/v1/ens-subscriptions/{subscriptionId}

## Overview

Deletes a subscription.

### URL Parameters



| Name               | Type   |              | Description                                       |
| ------------------ | ------ | ------------ | ------------------------------------------------- |
| **subscriptionId** | string | **Required** | Unique identifier for the subscription to delete. |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
DELETE /platform/v1/ens-subscriptions/d89c87c4-70f8-43d6-be1e-f01dce97fe4c
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### HTTP Responses

| Response         | Reason                         |
| ---------------- | ------------------------------ |
| 200 Success      | Subscription deleted.          |
| 403 Forbidden    | Failed to pass authorization.  |
| 404 Not Found    | Subscription ID doesn’t exist. |
| 500 Server Error | Internal error                 |

## See Also

- [Event Notification Service](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens.html)
