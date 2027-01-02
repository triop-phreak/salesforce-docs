---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95aab3bd3ae8272a92e28d870da28ba57eef3ecd64203cdbbe678b4b0731b0e
title: DELETE /sms/v1/keyword/{keyword}/{longCode}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteKeywordViaKeywordLongCode.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/deleteKeywordViaKeywordLongCode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9c69f270ec876337c1309cdf090cb0037d8931eda134e07fac2455c335171ee
products:
  - Marketing Cloud Engagement
---
# DELETE /sms/v1/keyword/{keyword}/{longCode}

## Overview

Deletes a keyword on an account given a keyword and long code.

### JSON Parameters



| Name         | Type   |     | Description                                       |
| ------------ | ------ | --- | ------------------------------------------------- |
| **keyword**  | string |     | The keyword that will be deleted                  |
| **longCode** | string |     | The long code of the keyword that will be deleted |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
DELETE /sms/v1/keyword
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "LongCode": "5550003232",
    "Keyword": "TEST"
}
```

**Example Response**

```js
HTTP/1.1 202 Accepted
{
    "Status": "SUCCESS Keyword with id alm5LXNSSktGMGluRznRb1Rb1R5MDZFQTo4Njow was successfully delete."
}
```
