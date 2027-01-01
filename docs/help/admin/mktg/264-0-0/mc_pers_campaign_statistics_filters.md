---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba050788365e445c97d7de4eea21672d64b35fe067fede2e9a0237675ca2769
title: Campaign Statistics Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_campaign_statistics_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3f26d99866d71b42c9ab37de08ee2b941911c6943e69361752e2b637a2804de
description: Use campaign statistics filters to focus on how various subgroups behave in a campaign. You can view statistics based on selected results filters, tailor statistics output to account for outliers, view statistics by attribution and activity, or compare baselines.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Campaign Statistics Filters

Use campaign statistics filters to focus on how various subgroups behave in a campaign. You can view statistics based on selected results filters, tailor statistics output to account for outliers, view statistics by attribution and activity, or compare baselines.

 
| Filtering Option | Description |
| --- | --- |
| Outlier Filtering | This option is available if you configured outliers for the Catalog and Profile objects. If you turn on Outlier Filtering, you exclude outliers in campaign statistics. For example, a visitor placing an order significantly higher in value than the average order can skew the statistics for your campaign. Outlier filtering can exclude this order, resulting in a more accurate view of campaign performance. |
| Results Filter | Select a results filter to view campaign statistics only for visitors that meet the filter criteria. For example, the First Visit filter excludes visitors who didn’t complete the campaign as a first-time visitor. To see if campaign performance varies between devices, use the Device Type filter. You can also apply a segment that is configured as a filter. |
| Attribution Type | The two attribution types are view and click. View shows conversions from visitors who received a campaign impression during the selected time frame. Click shows conversions from visitors who click any tracked, clickable element of the campaign. |
| Attribution Window | The attribution window is the time period between visit impression and goal completion. The time period that you choose depends on how quickly you expect a visitor to convert after exposure to the campaign. For example, 30 minutes (the default) is the typical attribution window for a campaign designed to drive an immediate response, such as an email capture popup. |
| Comparison Baseline | You can compare campaign metrics against a baseline. For example, you can compare one experience to another or to a control experience to see which has a higher revenue or conversion rate. |

#### See Also

- [Results Filter Attribution Statistics](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_results_filter_att_stats.htm&release=264.0.0&type=5 "How Personalization calculates attribution statistics can depend on whether individuals are included or excluded from the calculations based on their campaign activity.")
- [Get Statistics for a Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_view.htm&release=264.0.0&type=5 "Monitor and analyze the effectiveness of a campaign. You can apply different filters to view activity and attribution metrics during a particular time period. To collect statistics, the campaign must have recorded campaign impressions.")