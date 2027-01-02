---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6b374f1a800d02264b6be8bde17ddf3b7165de0baa9b8605718709710b49a3e
title: Tracking.ClickRetrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendTrackingClicksRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendTrackingClicksRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a40add1ba513f06909bc36087c1a5cdb411dbe5febd707240929cbd80cb2e9f3
products:
  - Marketing Cloud Engagement
---
# Tracking.ClickRetrieve

## Overview

Returns click tracking information for this send specified by the specified filter criteria

### Syntax

Tracking.ClickRetrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                              |
| ------- | ------ | ------------ | ---------------------------------------- |
| **1**   | string | **Required** | Criteria used to filter tracking results |

## Example

This sample code returns click tracking information for the send with the send ID of 12345.

```
var singleSend = Send.Init(12345);
var results = singleSend.Tracking.Clicks.Retrieve({Property:"ID",SimpleOperator:"equals",Value:12345});
```
