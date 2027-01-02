---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 487e3a2f1898f41ad2d1fc1ddcfa71aa714e53959f371b6d8fc69e3f229c5f64
title: GET /sms/v1/contacts/queueImport/{id}/status/{tokenId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getContactImportStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/getContactImportStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d83b1b8ab73d06a1bd5ff6a6109ccb0584694a35472fa70abf3c95f9ffae5e7
products:
  - Marketing Cloud Engagement
---
# GET /sms/v1/contacts/queueImport/{id}/status/{tokenId}

## Overview

Retrieves the status of an import job.

### URL Parameters



| Name        | Type   |              | Description                                                 |
| ----------- | ------ | ------------ | ----------------------------------------------------------- |
| **ListID**  | string | **Required** | The ID of the List found in the MobileConnect interface     |
| **TokenID** | string | **Required** | The unique ID returned when using the ImportQueue operation |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /sms/v1/contacts/queueImport/UEhwdktFWXpFZUs3Z3hRUW45R2dBQTo2Mzow/status/NzY2MTU6NDI6MA
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
HTTP/1.1 202 Accepted
{
    "tokenId": "NzY2MTU6NDI6MA",
    "status": "Completed",
    "createdDate": "2012-12-19T14:16:16.270Z",
    "type": "Import"
}
```
