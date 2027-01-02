---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2b3196583c95e85d3de506f4ef9ee28e9cd26918ca3446f33ea761aa8882ea
title: DELETE /sms/v1/keyword/{keyword}/{shortCode}/{countryCode}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteKeywordViaKeywordShortCodeCountryCode.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/deleteKeywordViaKeywordShortCodeCountryCode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10f27483645d4edee338608e16bd683c85e5a6a8c5411d66613f90ffabf020fd
products:
  - Marketing Cloud Engagement
---
# DELETE /sms/v1/keyword/{keyword}/{shortCode}/{countryCode}

## Overview

Deletes a keyword on an account given a keyword, short code, and country code.

### JSON Parameters



| Name            | Type   |     | Description                                                                   |
| --------------- | ------ | --- | ----------------------------------------------------------------------------- |
| **keyword**     | string |     | The keyword that will be deleted                                              |
| **shortCode**   | string |     | The short code of the keyword that will be deleted                            |
| **countryCode** | string |     | The two letter country code specifying the country that short code belongs to |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
DELETE /sms/v1/keyword
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "ShortCode": "89239",
    "Keyword": "TEST",
    "CountryCode": "US"
}
```

**Example Response**

```js
HTTP/1.1 202 Accepted
{
    "Status": "SUCCESS Keyword with id alm5LXNSSktGMGluRznRb1Rb1R5MDZFQTo4Njow was successfully delete."
}
```
