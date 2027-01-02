---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15056c3557dd61a7cd155cdd0ac1793fd3d60e041207dabe35b2d98493e37ce7
title: DELETE /sms/v1/keyword/{keywordId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteKeywordViaKeywordId.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/deleteKeywordViaKeywordId.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8acdfbde706d0717eeb0874513e8e5a344c64f07dbdd5ce7bceecc26b217c928
products:
  - Marketing Cloud Engagement
---
# DELETE /sms/v1/keyword/{keywordId}

## Overview

Deletes a keyword on an account given a keyword Id.

### URL Parameters



| Name          | Type   |              | Description                                |
| ------------- | ------ | ------------ | ------------------------------------------ |
| **keywordId** | string | **Required** | Encoded Id of keyword that will be deleted |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
DELETE /sms/v1/keyword/alm5LXNSSktGMGluRznRb1Rb1R5MDZFQTo4Njow
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
HTTP/1.1 202 Accepted
{
    "Status": "SUCCESS Keyword with id alm5LXNSSktGMGluRznRb1Rb1R5MDZFQTo4Njow was successfully delete."
}
```
