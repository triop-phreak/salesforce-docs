---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cac215c27a3dc4e90087f968ef78b789dd74a9f5873d9481e4eea4a81aa6950f
title: GET /platform/v1/ens-callbacks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getAllCallbacks.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_event_notification/getAllCallbacks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46b5de71c9f365c428f3ebd8427431d2b12eabe15348f76b809e328f265afb71
products:
  - Marketing Cloud Engagement
---
# GET /platform/v1/ens-callbacks

Retrieves details about all registered callbacks.

## Usage

To retrieve information about callbacks, issue a GET request to the `/platform/v1/ens-callbacks` endpoint.

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /platform/v1/ens-callbacks
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The response contains information about all of the callbacks in the account.

```js
HTTP/1.1 200 Success
[{
    "callbackId": "65b885ab-c2b4-46fe-85d0-d6cb8be8057d",
    "callbackName": "cb1",
    "url": "https://example1.com/",
    "maxBatchSize": 1000,
    "status": "verified",
    "statusReason": "none"
  },
  {
    "callbackId": "65b885ab-c2b4-46fe-85d0-d6cb8be8057e",
    "callbackName": "cb2",
    "url": "https://example2.com/",
    "maxBatchSize": 750,
    "status": "verified",
          "statusReason": "none"
  }]
```

## HTTP Responses

This table lists the possible responses for this endpoint.

| Response           | Reason                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| `200 Success`      | The request to retrieve the callbacks succeeded.                                                       |
| `400 Bad Request`  | The request was invalid. Make sure the request includes all the required headers.                      |
| `403 Forbidden`    | The request couldn't be authorized. Make sure the request headers include a valid authorization token. |
| `500 Server Error` | An internal error occurred. Try your request again later.                                              |

## See Also

- [Event Notification Service](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens.html)
