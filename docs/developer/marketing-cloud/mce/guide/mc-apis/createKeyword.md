---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8ab09749304e5b20cf7002783fcf63c3d57c04205fef3f1c3c2a957636150f3
title: POST /sms/v1/keyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/createKeyword.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/createKeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c393093a9f74fb57ce83c4ea1fc6077f0ee7a68fcd43ff98443307884d80c42f
products:
  - Marketing Cloud Engagement
---
# POST /sms/v1/keyword

## Overview

Creates a keyword on an account.

### JSON Parameters



| Name            | Type   |     | Description                                                                   |
| --------------- | ------ | --- | ----------------------------------------------------------------------------- |
| **longCode**    | string |     | The long code that the keyword will be created on                             |
| **shortCode**   | string |     | The short code that the keyword will be created on                            |
| **keyword**     | string |     | The keyword that will be created                                              |
| **countryCode** | string |     | The two letter country code specifying the country that short code belongs to |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /sms/v1/keyword
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "ShortCode": "88976",
    "CountryCode": "US",
    "Keyword": "EXAMPLEONE"
}
```

**Example Response**

```js
HTTP/1.1 202 Accepted
{
    "KeywordId": "alm5LXNSSktGMGluRznRb1Rb1R5MDZFQTo4Njow"
}
```
