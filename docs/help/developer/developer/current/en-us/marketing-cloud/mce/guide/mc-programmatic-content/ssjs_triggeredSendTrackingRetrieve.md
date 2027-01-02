---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 215557794d37b1a81522f8eb21b7e6df19c5e6b43bf2f576357495afc9e286bb
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendTrackingRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendTrackingRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d6b2d62d1996d9daa4a7cfc75286c24aa47b2a7f81357afe3bc1dc19ddfc56
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Returns an array of tracking data related to the triggered send specified by the passed filter argument

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                |
| ------- | ------ | ------------ | ------------------------------------------ |
| **1**   | string | **Required** | Criteria used to search for triggered send |

## Example

This sample code retrieves an array of tracking data for the triggered send based on the specified filter criteria:

```
var tsd = TriggeredSend.Init("MyTSDKey");
var tsdTracking = tsd.Tracking.Retrieve();
```
