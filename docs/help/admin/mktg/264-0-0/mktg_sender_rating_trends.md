---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ead4bb61a33d5699237ad5de0d4da1fcbd19d89fb38287f9ffd4dab9f126747b
title: Interpret Sender Rating Trends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_sender_rating_trends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_trends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a06b51d1d8bb8f3dc9f76a7b6791fafdb143e6d3eb1024f6276b7419b6fd7e4b
description: Compare consecutive periods in the Sender Rating dashboard to distinguish a short-term change from a continuing deliverability or engagement issue. Read the Sender Rating trend together with its contributing metrics before deciding what to investigate.
products:
  - Marketing
release: "264"
---
# Interpret Sender Rating Trends

Compare consecutive periods in the Sender Rating dashboard to distinguish a short-term change from a continuing deliverability or engagement issue. Read the Sender Rating trend together with its contributing metrics before deciding what to investigate.

## Read the Comparison

When the dashboard shows a period-over-period value, compare the current period with the prior period shown in the dashboard. The trend line shows how the metric changed during the selected period.

- A positive Sender Rating change indicates improvement. A negative change indicates decline.
- Increases in open and click rates generally indicate stronger engagement. Decreases can require investigation.
- Increases in complaint, bounce, and opt-out rates indicate greater risk. Decreases generally indicate improvement.
- A send-volume increase isn't positive or negative by itself. Compare it with complaint, bounce, open, and click rates.

Use the metric value and threshold together. A metric can improve from the previous week and remain in a warning or critical range.

## Identify a Pattern

Compare consecutive periods before treating a movement as a continuing trend. A sharp change in one period can point to a specific campaign or segment. Similar movement across multiple periods can indicate a broader issue with audience quality, message frequency, or engagement.

Compare Sender Rating with all six contributing metrics. For example, if Sender Rating declines while complaint and bounce rates increase, investigate those rates before engagement metrics. If open and click rates decline while complaint and bounce rates remain stable, review engagement-related recommendations.

## Investigate a Change

Use the dashboard filters to keep the comparison scope consistent. To analyze a metric in more detail, open the metric's actions menu and select **Open**. Review the available time ranges and dimensions to identify the campaigns, segments, or other factors associated with the change.

Review **Recommended Actions** when a metric enters a warning or critical condition. For the values used to assess each condition, see [Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&release=264.0.0&type=5 "Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in Recommended Actions.").

#### See Also

- [_Salesforce Help:_ Monitor Email Deliverability](https://help.salesforce.com/s/articleView?id=mktg.mktg_monitor_email_deliverability.htm&language=en_US)
- [_Salesforce Help:_ Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&language=en_US)