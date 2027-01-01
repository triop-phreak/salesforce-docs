---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ad761b2cfa5db8a2354180f86754b6f362023d1ccecba88d8d6eb6e48a9cce
title: Configure and Train a Meridian Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_meridian_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46dc5ddb9d8120ce4eeb404c8321b766fe3388816932f7b9c2509b40be1ab817
description: Create a meridian model to measure channel performance and generate budget optimization recommendations from your Marketing Intelligence data.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Configure and Train a Meridian Model

Create a meridian model to measure channel performance and generate budget optimization recommendations from your Marketing Intelligence data.

Before you begin, make sure that your data meets these requirements.

- You have existing data pipelines in Marketing Intelligence for the activity and the spend data for paid-media that you want to train meridian.
- Your revenue or conversion data is available in Data Cloud.
- Your selected data covers at least 52 weeks. For more reliable results, use at least two years.
- Optional external-factor data is available in Data Cloud and corresponds with the selected marketing data period.

1. From the App Launcher, find and select **Marketing Intelligence**.
2. Select **Planning Center**, and then select **Meridian Modeling**.
3. Click **New Model**.
4. Select the data space, enter a model name, and add an optional description.
5. Click **Next**.
6. To add marketing data, click **Add Data Source**.
7. Select the marketing sources and the data pipelines to include. Review the weeks of historical data shown for each pipeline.
8. Click **Apply**.
9. For each data source, select the measurements for meridian to use.
    
    - For an API source, select **Impressions** or **Clicks**.
    - For an owned source, select the activity measurement for meridian to use.
    - For a Total Connect source, select **Activity** and **Spend**. For example, for TV data, select GRPs as the activity and Unique Households as the spend.
10. Review **Overall Data Health** before you continue. The score shows whether the selected sources have enough history to train a reliable model. Use the score to decide whether to continue or add more data.
    
    A source that shows **On target** has enough history. If a source is **Below target**, add history or select a source with more weeks. The card shows how many additional weeks raise the score. Data Readiness is the share of the selected history that’s ready for training. Data Readiness is the share of the selected history that is ready for training.
11. Click **Next**.
12. Select a KPI. Meridian uses outcome data from Data 360 DMOs to measure marketing performance.
    
    - Select **Revenue** if you measure your business results monetary value. Use revenue data that’s complete, consistent, and aligned with the timeframe and granularity of the activity data that you selected.
    - Select **Conversions** if your outcome is a count, such as leads, sign-ups, purchases, or cases. Also select **Conversions** if revenue is missing, delayed, or unreliable. To get ROI-based insights, optionally add revenue that matches the conversions and timeframe.
13. Under **Connect Performance Data**, select the DMO, the field, and the date for that KPI.
    
    - For **Revenue**, select the field that contains the revenue amount.
    - For **Conversions**, select the field that contains the conversion value.
14. Click **Next**.
15. To account for nonmarketing influences, add external factors. Turn on a factor, and then select the DMO, field, and date.
16. To add a custom external factor, click **Add Custom Factor**. Enter a name and a description. Select the DMO, the field, and the date. Select an aggregation, and then click **Add**.
17. To use an attribution model, select the **Touch-Based Attribution** tab. Turn on **Enrich Meridian with Touch-Based Attribution Insights**, and then select an [attribution model](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_multi_touch_attribution.htm&release=264.0.0&type=5 "Multi-Touch Attribution (MTA) in Marketing Intelligence shows how each engagement contributes to conversions across your marketing efforts. MTA connects first-party and third-party interactions across email, SMS, social, search, and other channels to help you understand the true impact of your campaigns.").
    
    Meridian measures channels by week, so when two channels rise and fall together, it can be hard to tell which one drove the revenue or conversions. Touch-based attribution adds the conversion path as prior insights, which helps Meridian separate those channels and estimate each channel’s impact more accurately.
18. Review the **Overall Data Health** and **Data Readiness**, and then click **Deploy**.
    
    After you deploy, training starts and can take up to 2 hours. The performance dashboard shows results only after training finishes.

#### See Also

- [Multi-Touch Attribution in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_multi_touch_attribution.htm&release=264.0.0&type=5 "Multi-Touch Attribution (MTA) in Marketing Intelligence shows how each engagement contributes to conversions across your marketing efforts. MTA connects first-party and third-party interactions across email, SMS, social, search, and other channels to help you understand the true impact of your campaigns.")