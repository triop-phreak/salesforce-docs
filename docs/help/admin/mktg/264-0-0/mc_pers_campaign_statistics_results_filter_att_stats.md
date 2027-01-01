---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d355e25073696d9447029030926f4931a7850054284fd6c4a99398688c1143
title: Results Filter Attribution Statistics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_campaign_statistics_results_filter_att_stats.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_results_filter_att_stats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38ba43371200ab683c6e9dadaaa1175327de0f504f6508b27c13673e152b31fc
description: How Personalization calculates attribution statistics can depend on whether individuals are included or excluded from the calculations based on their campaign activity.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Results Filter Attribution Statistics

How Personalization calculates attribution statistics can depend on whether individuals are included or excluded from the calculations based on their campaign activity.

![Screen capture of the Campaign Statistics page highlighting attribution and activity metrics.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_campaign_statistics_page.png)

Attribution statistics (1) show values attributed to individuals who have completed the campaign goal, such as a conversion or purchase. Whereas activity statistics (2) include values for all individuals who engaged with the campaign, regardless of whether a conversion or purchase occurred.

When you select a results filter, Personalization applies the filter against campaign events (impressions, views or clicks, and conversions or goals) for the selected start and end dates and time settings. For Personalization to include individuals in attribution statistics, they must match the selected filter for all campaign events within the time range. If they don’t meet this criteria, Personalization excludes the individuals from calculations.

For example, a site visitor impresses anonymously and then logs in to make a purchase, all within the attribution window time frame. The visitor uses both user states (Anonymous and Logged In) and makes a purchase within the attribution window, so Personalization doesn’t include that visitor in attribution calculations when the Results Filter is set to Anonymous. Because individuals aren’t included in the filtered calculation under these conditions, sums of complementary filters, such as Anonymous and Logged In, don’t always match unfiltered totals.

#### See Also

- [Campaign Statistics Filters](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_filters.htm&release=264.0.0&type=5 "Use campaign statistics filters to focus on how various subgroups behave in a campaign. You can view statistics based on selected results filters, tailor statistics output to account for outliers, view statistics by attribution and activity, or compare baselines.")
- [Get Statistics for a Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_view.htm&release=264.0.0&type=5 "Monitor and analyze the effectiveness of a campaign. You can apply different filters to view activity and attribution metrics during a particular time period. To collect statistics, the campaign must have recorded campaign impressions.")