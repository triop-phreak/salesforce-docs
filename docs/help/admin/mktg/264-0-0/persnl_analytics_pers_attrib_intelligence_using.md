---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee428e0be2bc645a78f7972bb4565d4f4fa54d7418bfea9f573ac851adfb0748
title: Using the Personalization Attribution Intelligence Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_pers_attrib_intelligence_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_pers_attrib_intelligence_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492c8294bc3e6d323160a3ab25ec32085a0f16ead061b4fb49e8f2f06c635cf6
description: Use Attribution Intelligence dashboards in Salesforce Personalization to view funnel stage conversions related to a specific attribution model and analytic totals for each stage.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Using the Personalization Attribution Intelligence Dashboard

Use Attribution Intelligence dashboards in Salesforce Personalization to view funnel stage conversions related to a specific attribution model and analytic totals for each stage.

## Global Filters

The filters for Personalization Point, Recommender, and timeframe selection in the first section of the Analytics tab are global. Modifying any of these values affects the display of all dashboard metrics.

## Funnel Stage Conversion

The second section of the attribution dashboard shows funnel stage conversion metrics. The stages shown for the conversion funnel reflect the engagement signals (stages) configured for the specific attribution model selected. The values display total stage counts and conversion rates from one stage to the next.

![Image showing the funnel stage conversion from an attribution dashboard. The image shows a funnel graph with conversion percentages listed for each stage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_analytics_attribution_funnel_stage_conversion.png)

When interpreting funnel stage conversion results, keep these considerations in mind:

- Each attribution model can have different stages and different numbers of stages. For these reasons, the labels for the Funnel Stage Conversion section can be different for each attribution model.
- Funnel conversion always progresses from left (the entrance) to right (the exit).
- The entrance to the funnel always shows the total number of individuals who have started the conversion journey. As individuals progress through the funnel, the total number of individuals typically decreases at each juncture, showing the total number of conversions at each stage.
- The conversion rate for a stage appears as a percentage as compared to the previous stage. For predefined configurations, Views shows total individuals, Clicks shows percent conversion of clicks/views, Carts shows percentage conversion of carts/clicks, and Orders shows percentage conversion of orders/carts.

## Attribution Tables

The tables in the third and fourth sections of the dashboard show attributions by decision and by content, respectively.

The Attribution by Decision table always includes the Personalization Point, Decision, and Recommender columns by default.

![Image showing the Attribution by Decision table. In this example, the preconfigured stage columns are for views, clicks, carts, and orders. Attribution columns include orders placed and revenue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_analytics_attribution_decision_table.png)

The Attribution by Content table always includes the Personalization Point, Decision, Recommender, and Content ID columns by default.

![Image showing the Attribution by Content table. In this example, the preconfigured stage columns are for views, clicks, carts, and orders. Attribution columns include orders placed and revenue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_analytics_attribution_content_table.png)

All other columns in each table reflect the engagement signals (stages) configured for the specific attribution model selected.

#### See Also

- [Visualize Personalization Attribution Intelligence](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attribution_intelligence.htm&release=264.0.0&type=5 "Attribution intelligence leverages engagement data from attribution models to provide deeper insights into the effectiveness of the personalized output you build with Salesforce Personalization. The attribution intelligence dashboard and analytics highlight how engagement with specific personalization points or personalized content relate directly to business goals and important performance indicators.")
- [View Attribution Intelligence for Active Attribution Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_view.htm&release=264.0.0&type=5 "You can view analytics for active attribution configurations using the attribution intelligence dashboard. Attribution intelligence provides analytics for all personalization points and all associated content.")