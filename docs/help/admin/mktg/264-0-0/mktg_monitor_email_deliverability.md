---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61bae92c85eb5e2c07a63e52a19bae977b2e2fe3c22f04ca4c9a4646fe3f66bc
title: Monitor Email Deliverability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_monitor_email_deliverability.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_monitor_email_deliverability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d55db9e193f36e91581d41c6bc800bb478d78ac14a0dc63924f32ab8a35565ae
description: Use the Campaign Deliverability dashboard to assess sender health, investigate changes in email performance, and review recommended steps to improve deliverability.
products:
  - Marketing
release: "264"
---
# Monitor Email Deliverability

Use the **Campaign Deliverability** dashboard to assess sender health, investigate changes in email performance, and review recommended steps to improve deliverability.

## Open the Dashboard

Access email deliverability information at either level:

- **Account:** In the Marketing Cloud app, go to **Marketing Analytics**, and then select **Campaign Deliverability**.
- **Campaign:** Go to **Campaigns**, select a campaign, and then select **Deliverability**.

## Recommended Actions

**Recommended Actions** shows up to five critical and warning recommendations. These recommendations aren't affected by dashboard filters. Select **Show More** to review a recommendation. See [Act on Email Deliverability Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mktg_email_deliverability_recommendations.htm&release=264.0.0&type=5 "Review the campaigns and segments contributing to a deliverability or engagement condition. Then complete the recommended steps to improve the affected metric.").

## Sender Rating Metrics

Sender Rating is a score from 0 through 100 that reflects the health of your email program. The dashboard shows the metrics that make up the score and how they change. See [Understand How Sender Rating Is Calculated](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_calculation.htm&release=264.0.0&type=5 "Sender Rating is a score from 0 through 100 that reflects the health of your email program. Use the contributing metrics to understand changes in the score.").

## Campaign Performance

**Campaign Performance** shows top- and bottom-performing campaigns, bounce reasons, sending and recipient-domain performance, delivery-status trends, and detailed deliverability metrics. To investigate a metric, open its actions menu and select **Open**.

## Data Alerts

Create a Data Alert from a metric's actions menu to receive an email when a metric meets a condition that you set. See [Set Up Data Alerts for Email Metrics](https://help.salesforce.com/s/articleView?id=mktg.mktg_email_metric_data_alerts.htm&release=264.0.0&type=5 "Create a Data Alert to receive an email notification when an email metric meets the condition that you define.").

- **[Set Up Data Alerts for Email Metrics (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mktg_email_metric_data_alerts.htm&release=264.0.0&type=5)**  
    Create a Data Alert to receive an email notification when an email metric meets the condition that you define.
- **[Act on Email Deliverability Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mktg_email_deliverability_recommendations.htm&release=264.0.0&type=5)**  
    Review the campaigns and segments contributing to a deliverability or engagement condition. Then complete the recommended steps to improve the affected metric.
- **[Understand How Sender Rating Is Calculated](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_calculation.htm&release=264.0.0&type=5)**  
    Sender Rating is a score from 0 through 100 that reflects the health of your email program. Use the contributing metrics to understand changes in the score.
- **[Interpret Sender Rating Trends](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_trends.htm&release=264.0.0&type=5)**  
    Compare consecutive periods in the Sender Rating dashboard to distinguish a short-term change from a continuing deliverability or engagement issue. Read the Sender Rating trend together with its contributing metrics before deciding what to investigate.
- **[Understand the Sender Rating Recovery Timeline](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_recovery.htm&release=264.0.0&type=5)**  
    Sender Rating recovery depends on which metrics caused the decline and whether improvements continue. Recovery has no fixed published duration, so monitor the score, contributing metrics, and recommendations across consecutive periods.
- **[Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&release=264.0.0&type=5)**  
    Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in **Recommended Actions**.