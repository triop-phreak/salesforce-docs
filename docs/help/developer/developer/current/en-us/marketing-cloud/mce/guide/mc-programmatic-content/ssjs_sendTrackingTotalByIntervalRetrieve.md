---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc4703e6e99dd08278a46569e2b8e06aef3847156cb7a0c51f1515ca3d2dffc6
title: Tracking.TotalByIntervalRetrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendTrackingTotalByIntervalRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendTrackingTotalByIntervalRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc9e1fac566eb546847bd1bf76acea77cf836554a7efcd3a3bf328f4938893c8
products:
  - Marketing Cloud Engagement
---
# Tracking.TotalByIntervalRetrieve

## Overview

Returns tracking data related to an initialized send specified by type, duration, and interval

### Syntax

Tracking.TotalByIntervalRetrieve(1, 2, 3, 4)

### Function Properties



| Ordinal | Type   |              | Description                                                                             |
| ------- | ------ | ------------ | --------------------------------------------------------------------------------------- |
| **1**   | string | **Required** | Type of data to aggregate and return. Choose Send, Open, Click, Bounce, or Unsubscribe. |
| **2**   | string | **Required** | Start date of data period                                                               |
| **3**   | string | **Required** | End date of data period                                                                 |
| **4**   | string | **Required** | Interval used to aggregate data. Choose day or hour.                                    |

## Example

This sample code returns a month's worth of click data for the initialized send aggregated by day:

```
var singleSend = Send.Init(12345);
var results = singleSend.Tracking.TotalByInterval.Retrieve('Click', '07-01-2010', '07-31-2010', 'day');
```
