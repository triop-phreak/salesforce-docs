---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52998d52f3932076600a4eb345d20792370d425630334a655bba7eeb5cc8fd14
title: POST /sms/v1/messageList/{id}/deliveryReport/{tokenId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageListDeliveryReport.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/messageListDeliveryReport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6918f723f9257d1d88f0bf9e0c267125c4edaa8f5885b2f9577d773f11a23f58
products:
  - Marketing Cloud Engagement
---
# POST /sms/v1/messageList/{id}/deliveryReport/{tokenId}

## Overview

Triggers a delivery report for messageList API.

### URL Parameters



| Name          | Type   |              | Description                                                                            |
| ------------- | ------ | ------------ | -------------------------------------------------------------------------------------- |
| **tokenid**   | string | **Required** | The ID provided in the MessageList REST response                                       |
| **messageID** | string | **Required** | The API key of the message definition (configured in the MobileConnect user interface) |

### JSON Parameters



| Name         | Type   |              | Description                                            |
| ------------ | ------ | ------------ | ------------------------------------------------------ |
| **fileName** | string | **Required** | The name of the report file in your FTP/reports folder |

### Usage

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /sms/v1/messageList/{messageID}/deliveryReport/{tokenid}
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
  "filename": "DeliveryReportFileName"
}
```
