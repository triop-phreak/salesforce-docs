---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a44e05226b4c356c3077c751c1c7d631e3efe5b80f5e1fe2787339239858fd58
title: POST /contacts/v1/operations/restrict/{operationID}/retry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/RetryContactRestrict.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/RetryContactRestrict.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b1bda6cea1389eaa544448fb8f291d1d11311cbb7c58362de53a41337134186
products:
  - Marketing Cloud Engagement
---
# POST /contacts/v1/operations/restrict/{operationID}/retry

## Overview

Retry failed contact restrict operation.

### URL Parameters



| Name            | Type   |     | Description |
| --------------- | ------ | --- | ----------- |
| **operationID** | string |     | undefined   |

### Responses

| Status  | Name                    | Type    | Description                                                                                                                  |
| ------- | ----------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **200** | &nbsp;                  | &nbsp;  | **Retry restrict operation response.**                                                                                       |
| &nbsp;  | operationID             | integer | Operation ID for the retried request.                                                                                        |
| &nbsp;  | operationRestarted      | boolean | Indicates whether the request restarted.                                                                                     |
| &nbsp;  | requestServiceMessageID | guid    | Service message ID for the request.                                                                                          |
| &nbsp;  | responseDateTime        | integer | The date and time of the retry response is in GMT time.                                                                      |
| &nbsp;  | resultMessages          | array   | Messages about the request, like resulttype and resultcode. If the request results in errors, those details are listed here. |
| &nbsp;  | serviceMessageID        | guid    | Service message ID for the response.                                                                                         |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /contacts/v1/operations/restrict/16411/retry
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
{
    "operationID": 16411,
    "operationRestarted": true,
    "requestServiceMessageID": "70f956f8-cd35-4c75-b045-86dff08f7e21",
    "responseDateTime": "2018-06-05T10:00:00.4006445-06:00",
    "resultMessages": [],
    "serviceMessageID": "94a88190-d9e3-4ed4-8256-eb0c62c7d5e1"
}
```
