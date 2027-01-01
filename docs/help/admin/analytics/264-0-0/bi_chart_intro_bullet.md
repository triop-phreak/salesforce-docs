---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b9660720150bb75697e840c8f0a6a151d2e663b932a81593230c5fddd456a3f
title: Bullet Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_bullet.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_bullet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6ad42b9772d6e5bf25ca6075cccf98da2a6c744e25d564e2b05561a7b874e6
description: Bullet charts are perfect for comparing metrics against quantitative benchmarks and references, like current revenue with target revenue.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Bullet Charts

Bullet charts are perfect for comparing metrics against quantitative benchmarks and references, like current revenue with target revenue.

## Create a Bullet Chart

Measure current revenue against target revenue and compare it with last quarter's revenue with a bullet chart.

You've got a dataset with opportunity information. From that dataset, you can measure current revenue by finding the sum of the amount field. With a bullet chart, you can then measure current revenue against qualitative values, like target revenue.

The background bar represents target revenue, divided into three sections that represent qualitative performance: red for bad, yellow for good, and green for great. The black bar (also known as a bullet) shows the current revenue. The blue reference line marks last quarter's revenue.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Bullet** chart type.
2. In the Value field, add the measure that you want to analyze, like sum of amount.
3. To customize the bullet chart, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    In this current revenue by target revenue example, set a target revenue, band colors, and a reference line.
    
    First, set target revenue. Expand **Range Values** and set **Max** to your target revenue. For example, $300,000,000.00.
    
    Let's make the bar and bullet a bit bigger. Expand **Bullet** and set **Range weight** to 200 and **Bar weight** to 40.
    
    To add last quarter's revenue, click **\+ Reference Line**, set value to last quarter's revenue (for example, $190,000,000.00), and set **Label** to Last Quarter.
    
    Set bins in Conditional Formatting to create band colors on the background bar to create bands that represent qualitative performance: red for bad, yellow for good, and green for great. The black bar (also known as a bullet) shows the current revenue.
    
    The bullet chart now makes it easy to see current revenue against target revenue.
    
    ![A bullet chart shoing current revenue against target revenue](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_bullet.png)