---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b12df20277f63c0e391653958634dc948f4f85c15fe505192123a545f4556ace
title: Tracking.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendTrackingRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendTrackingRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 004442820e06529dc573245feb6a3a69a60e88eff22251851737bd1071a1a9d4
products:
  - Marketing Cloud Engagement
---
# Tracking.Retrieve

## Overview

Returns an array of tracking data related to any sends specified by the passed filter argument

### Syntax

Tracking.Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                      |
| ------- | ------ | ------------ | -------------------------------- |
| **1**   | string | **Required** | Criteria used to search for send |

## Example

This sample code retrieves an array of tracking data for the send(s) based on the specified filter criteria:

```
var sendTracking = Send.Tracking.Retrieve({Property:"SendID",SimpleOperator:"equals",Value:12345});
```
