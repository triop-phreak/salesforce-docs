---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e28eed0954be91fe5f3e48e8eed9e364cb59f7d4264aafa60c623379f40d77d
title: Track Changes in Your Sales Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_historical_opportunities.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_historical_opportunities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3549fcc1b382872f0bdbf33aa7e1505f67b543855ebe07bb3d68066af1d35fec
description: A historical report can help you monitor your company’s sales pipeline to make sure it contains enough activity to meet current and future sales goals. For example, focus on deals whose value grew or shrank in the last three months, or deals that moved into or out of a given target period.
products:
  - Cross Cloud
release: "264"
---
# Track Changes in Your Sales Pipeline

A historical report can help you monitor your company’s sales pipeline to make sure it contains enough activity to meet current and future sales goals. For example, focus on deals whose value grew or shrank in the last three months, or deals that moved into or out of a given target period.

Compare historical and current values of key attributes of opportunities such as dates, amounts, and status, to see how your pipeline has changed over time. For example, this Lightning Experience report points out opportunity amounts and close dates that have changed since 3 months ago.

- Snapshot up to five dates to track day-to-day or week-to-week trends.
- Current and historical values are shown side by side for easy comparison.
- Changed dates and amounts are highlighted in red or green.

![An opportunity report with the historical trending custom report type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/historical_tracking_report_sample.png)

1. **[Watch Your Pipeline Change Over Time](https://help.salesforce.com/s/articleView?id=analytics.reports_track_pipeline_value.htm&release=264.0.0&type=5)**  
    Let’s say you want to know how the total value of your pipeline today compares with its value yesterday. Create a simple report to compare the two dates.
2. **[Identify Historical Deals Over a Given Value](https://help.salesforce.com/s/articleView?id=analytics.reports_track_pipeline_deal_value.htm&release=264.0.0&type=5)**  
    Suppose you want to focus only on deals in your pipeline worth more than $5,000, but you’re not concerned about today’s fluctuations. Use a historical trending report that filters out any deal with a value that was below $5,000 yesterday.
3. **[Find Deals that Have Been Pushed Out](https://help.salesforce.com/s/articleView?id=analytics.reports_track_pipeline_mix.htm&release=264.0.0&type=5)**  
    To focus on deals that are taking more time to close than expected, create a historical trending report that finds deals in your pipeline that have had their close dates moved to a later date.
4. **[Identify Shrinking Deals](https://help.salesforce.com/s/articleView?id=analytics.reports_track_pipeline_deal_value_change.htm&release=264.0.0&type=5)**  
    Historical trending analysis can help you prioritize by quickly identifying deals that are at risk. For example, target the deals in your pipeline that have decreased in value since yesterday. Use a historical trending report that gives you the deals whose value yesterday was greater than their value today.