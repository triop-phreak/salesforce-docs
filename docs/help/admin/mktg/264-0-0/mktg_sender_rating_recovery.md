---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f47bc1de6d860e4c5528047396c4ed680b5f823b394ceb840dc98fa9c86e2c68
title: Understand the Sender Rating Recovery Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_sender_rating_recovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_recovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96ceadc1b0fc578712934aefdb9211205aa1e487e402abbedb650af01a2a2105
description: Sender Rating recovery depends on which metrics caused the decline and whether improvements continue. Recovery has no fixed published duration, so monitor the score, contributing metrics, and recommendations across consecutive periods.
products:
  - Marketing
release: "264"
---
# Understand the Sender Rating Recovery Timeline

Sender Rating recovery depends on which metrics caused the decline and whether improvements continue. Recovery has no fixed published duration, so monitor the score, contributing metrics, and recommendations across consecutive periods.

## What to Expect During Recovery

Sender Rating can improve before all contributing metrics recover. Continue monitoring the score, thresholds, and active recommendations as the state progresses from Critical to Moderate to Good. See [Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&release=264.0.0&type=5 "Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in Recommended Actions.") for the numeric ranges.

## Recovery Targets and Timing

An alert threshold, a recovery target, and a mitigation-eligibility condition serve different purposes.

  
| Metric | Purpose | Value |
| --- | --- | --- |
| Sender Rating | Minimum recovery target | Above 50 |
| Email Open Rate | Recovery target | Above 30% |
| Email Complaints Rate | Recovery target | Below 0.1% |
| Email Complaints Rate | Mitigation eligibility after a critical event | Below 0.3% for 7 consecutive days |

Recovery time varies with the affected metrics, severity, and sustained improvement. The 7-day complaint-rate condition is the only confirmed recovery duration.

## Monitor Recovery

Track Sender Rating and affected metrics for the same account or campaign. Review active recommendations until the metrics reach their recovery targets. For severity values, see [Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&release=264.0.0&type=5 "Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in Recommended Actions."). For trend guidance, see [Interpret Sender Rating Trends](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_trends.htm&release=264.0.0&type=5 "Compare consecutive periods in the Sender Rating dashboard to distinguish a short-term change from a continuing deliverability or engagement issue. Read the Sender Rating trend together with its contributing metrics before deciding what to investigate.").

#### See Also

- [_Salesforce Help:_ Monitor Email Deliverability](https://help.salesforce.com/s/articleView?id=mktg.mktg_monitor_email_deliverability.htm&language=en_US)
- [_Salesforce Help:_ Interpret Sender Rating Trends](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_trends.htm&language=en_US)
- [_Salesforce Help:_ Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&language=en_US)