---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fecee3b8ef3d83fe0a6cea57b27c87929b5b8c9c60101f52e3646163c7011440
title: Sender Rating Thresholds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_sender_rating_thresholds.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14cefcde31d077ae9e3e4b4d35535b9a9eb9c60ed6baba57bd20f7a87d48456c
description: Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in Recommended Actions.
products:
  - Marketing
release: "264"
---
# Sender Rating Thresholds

Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in **Recommended Actions**.

## Severity Thresholds

   
| Metric | Good | Warning or Moderate | Critical |
| --- | --- | --- | --- |
| Sender Rating Score | 80 or higher | 50–79 | Below 50 |
| Email Sends | Stable | 25%–49% above the two-week daily average | More than 50% above the two-week daily average |
| Email Complaints Rate | Below 0.08% | 0.08%–0.249% | 0.25% or higher |
| Email Bounce Rate | Below 2% | 2%–5% | Above 5% |
| Email Open Rate | Above 30% | 15%–30% | Below 15% |
| Email Click Rate | Above 15% | 3%–15% | Below 3% |
| Email Opt-Out Rate | Below 0.2% | 0.2%–0.5% | Above 0.5% |

Warning is the intermediate severity for individual deliverability and engagement metrics. Moderate is the intermediate state for the Sender Rating score.

Values entered in **Manage Alerts** are user-defined Data Alert conditions and don't change these Sender Rating thresholds. For recovery targets and timing, see [Understand the Sender Rating Recovery Timeline](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_recovery.htm&release=264.0.0&type=5 "Sender Rating recovery depends on which metrics caused the decline and whether improvements continue. Recovery has no fixed published duration, so monitor the score, contributing metrics, and recommendations across consecutive periods.").

#### See Also

- [_Salesforce Help:_ Monitor Email Deliverability](https://help.salesforce.com/s/articleView?id=mktg.mktg_monitor_email_deliverability.htm&language=en_US)
- [_Salesforce Help:_ Set Up Data Alerts for Email Metrics (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mktg_email_metric_data_alerts.htm&language=en_US)
- [_Salesforce Help:_ Understand the Sender Rating Recovery Timeline](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_recovery.htm&language=en_US)