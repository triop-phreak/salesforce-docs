---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7596a3dbf4df860c884e88f13a37bf288fdc9c747fc681ce56d6b049df06bb58
title: GET /sms/v1/automation/importSend/{tokenid}/status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/importSendStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/importSendStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44a1498fb29613b650dc58e8787cb11f6d56c0db7305ce706a5decf7a993fc12
products:
  - Marketing Cloud Engagement
---
# GET /sms/v1/automation/importSend/{tokenid}/status

## Overview

Retrieves the status of a ImportSend automation.

### URL Parameters



| Name        | Type   |              | Description                                      |
| ----------- | ------ | ------------ | ------------------------------------------------ |
| **tokenID** | string | **Required** | The ID provided in the ImportSend REST response. |

### Usage

**Example Request**

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /sms/v1/automation/importSend/bzZ0cENGam1FZUtNX0poTDRYZzhlQTo2Mzow/status
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
{
"status": "Complete",
"lastUpdate": "2013-08-22T00:20:27.117Z",
"createdTime": "2013-08-22T00:12:38.317Z",
"startTime": "2013-08-22T00:12:38.31Z",
"completedTime": "2013-08-22T00:20:27.113Z",
"lastRunTime": "2013-08-22T00:12:38.31Z",
"source": "PracticeReminder.csv", // New in January 2014 Release
"inserted": 15, //number of new records in _MobileSubscription, new in January 2014 release
"updated": 0, // number of updated records, new in January 2014 release
"invalid": 0 // number of invalid rows in the import file, new in January 2014 release
}
```
