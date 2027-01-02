---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0515077622c3588374cb36f53110b650f97b928437264627fdc3c5371f69cf8f
title: Clicks.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendTrackingClicksRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendTrackingClicksRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 752bbac974fb086638c54f353ce04531782a774a738c667e2ccd063ecb0be53c
products:
  - Marketing Cloud Engagement
---
# Clicks.Retrieve

## Overview

Returns click tracking information for a triggered send specified by the specified filter criteria

### Syntax

Clicks.Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                              |
| ------- | ------ | ------------ | ---------------------------------------- |
| **1**   | string | **Required** | Criteria used to filter tracking results |

## Example

```
var tsd = TriggeredSend.Init("MyTSDKey");
var results = tsd.Tracking.Clicks.Retrieve({Property:"SendUrlID",SimpleOperator:"equals",Value:12345});
```
