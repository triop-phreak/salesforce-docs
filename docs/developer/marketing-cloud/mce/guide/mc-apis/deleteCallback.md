---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0acf961331d9f0d7a2bd7a5d49a3f225566baf127984eedde5f20b7a5ca78d65
title: DELETE /platform/v1/ens-callbacks/{callbackId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteCallback.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_event_notification/deleteCallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f8665d3f9199292f67044e0b330a7a67252dfc316c96d44cac039760d32b86a
products:
  - Marketing Cloud Engagement
---
# DELETE /platform/v1/ens-callbacks/{callbackId}

## Overview

Deletes a registered callback that isn't used by any subscriptions. Delete all subscriptions for the callback before deleting the callback.

### URL Parameters



| Name           | Type   |              | Description                        |
| -------------- | ------ | ------------ | ---------------------------------- |
| **callbackId** | string | **Required** | Unique identifier of the callback. |

## Usage

### Example Request

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
DELETE /platform/v1/ens-callbacks/65b885ab-c2b4-46fe-85d0-d6cb8be8057d
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### HTTP Responses

| Response         | Reason                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| 200 Success      | Callback is deleted.                                                                                          |
| 403 Forbidden    | Failed to pass authorization.                                                                                 |
| 404 Not Found    | Callback ID doesn’t exist.                                                                                    |
| 409 Conflict     | Subscriptions exist for the callback. Delete all subscriptions for the callback before deleting the callback. |
| 500 Server Error | Internal error                                                                                                |

## See Also

- [Event Notification Service](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens.html)
