---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71abeef0fc171c30dd000c8e4c34932684bb35e1461bcaa108aef6efd1aa66dc
title: Understand How Sender Rating Is Calculated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_sender_rating_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3504a29920c740dcbda759a5cc8168b2eb1a72370c338bc3d6fdc011c356411
description: Sender Rating is a score from 0 through 100 that reflects the health of your email program. Use the contributing metrics to understand changes in the score.
products:
  - Marketing
release: "264"
---
# Understand How Sender Rating Is Calculated

Sender Rating is a score from 0 through 100 that reflects the health of your email program. Use the contributing metrics to understand changes in the score.

## How the Score Is Calculated

Marketing Cloud calculates Sender Rating data daily across supported dimensions, including campaigns and segments. The dashboard shows a weighted average of the daily scores that match the filters you select. Scores with more delivered email count more.

The displayed Sender Rating is a weighted average based on delivered email volume:

`SUM(Score × Total Delivered) ÷ SUM(Total Delivered)`

Each matching record's score is multiplied by its delivered email volume. Records with more delivered emails have more influence on the displayed score.

For example, three matching records have scores of 80, 85, and 75 and delivered email volumes of 1,000, 400, and 600. The displayed Sender Rating is `(80 × 1,000 + 85 × 400 + 75 × 600) ÷ (1,000 + 400 + 600) = 79.5`.

This formula combines daily scores that match your filters. It doesn’t explain how Marketing Cloud calculates an individual daily score.

## Score Ranges

Sender Rating uses three states. In Critical, act to improve sender health. In Moderate, review contributing metrics and recommendations. In Good, continue monitoring the score and its contributing metrics. See [Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&release=264.0.0&type=5 "Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in Recommended Actions.") for the numeric ranges.

## What Affects the Score

Changes in these metrics can affect Sender Rating.

- **Email Sends:** A large change in send volume can affect reputation, especially when deliverability or engagement declines at the same time.
- **Email Complaints Rate:** An increase means that more recipients reported messages as spam.
- **Email Bounce Rate:** An increase can indicate address-quality or delivery problems.
- **Email Open Rate:** A decrease can indicate weaker engagement or delivery to a folder that recipients don't check.
- **Email Click Rate:** A decrease can indicate weaker engagement with message content.
- **Email Opt-Out Rate:** An increase means that more recipients have stopped receiving messages.

To investigate a change, see [Interpret Sender Rating Trends](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_trends.htm&release=264.0.0&type=5 "Compare consecutive periods in the Sender Rating dashboard to distinguish a short-term change from a continuing deliverability or engagement issue. Read the Sender Rating trend together with its contributing metrics before deciding what to investigate.") and [Act on Email Deliverability Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mktg_email_deliverability_recommendations.htm&release=264.0.0&type=5 "Review the campaigns and segments contributing to a deliverability or engagement condition. Then complete the recommended steps to improve the affected metric."). For recovery guidance, see [Understand the Sender Rating Recovery Timeline](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_recovery.htm&release=264.0.0&type=5 "Sender Rating recovery depends on which metrics caused the decline and whether improvements continue. Recovery has no fixed published duration, so monitor the score, contributing metrics, and recommendations across consecutive periods.").

#### See Also

- [_Salesforce Help:_ Monitor Email Deliverability](https://help.salesforce.com/s/articleView?id=mktg.mktg_monitor_email_deliverability.htm&language=en_US)
- [_Salesforce Help:_ Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&language=en_US)
- [_Salesforce Help:_ Act on Email Deliverability Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mktg_email_deliverability_recommendations.htm&language=en_US)
- [_Salesforce Help:_ Interpret Sender Rating Trends](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_trends.htm&language=en_US)
- [_Salesforce Help:_ Understand the Sender Rating Recovery Timeline](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_recovery.htm&language=en_US)