---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 109a1c720adc53db556dadb1f71cfad1df56d261030122118f45854f050d6eb6
title: TotalByInterval.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendTrackingTotalByIntervalRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendTrackingTotalByIntervalRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 648f9a5d3d9229f131bd136c1b8b96db905450a56b34e488cf3764a570501028
products:
  - Marketing Cloud Engagement
---
# TotalByInterval.Retrieve

## Overview

Returns tracking data related to an initialized triggered send specified by type, duration, and interval

### Syntax

TotalByInterval.Retrieve(1, 2, 3, 4)

### Function Properties



| Ordinal | Type     |              | Description                                                                                            |
| ------- | -------- | ------------ | ------------------------------------------------------------------------------------------------------ |
| **1**   | string   | **Required** | Type of data to aggregate and return. Valid values include Send, Open, CLick, Bounce, and Unsubscribe. |
| **2**   | datetime | **Required** | Start date for data period                                                                             |
| **3**   | datetime | **Required** | End date for data period                                                                               |
| **4**   | string   | **Required** | Interval used to aggregate data. Valid values include day and hour.                                    |

## Example

This sample code returns a month's worth of click data for the initialized triggered send aggregated by day:

```
var tsd = TriggeredSend.Init("MyTSDKey");
var results = tsd.Tracking.TotalByInterval.Retrieve('Click', '07-01-2010', '07-31-2010', 'day');
```
