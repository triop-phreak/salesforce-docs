---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c42f3e78b0241dc94dd570f63d1d21b45f11785d479f71a262d40247498b003
title: Goal Completions Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_report_results_goal_completion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_results_goal_completion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c4737eeb6183152bed12b4454c6c65e839e6d2395e04d574bd8725b7893ac30
description: Use the Goal Completions report to view total goal completions and the completion rate.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Goal Completions Report

Use the Goal Completions report to view total goal completions and the completion rate.

![Goal Completions report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_report_results_goal_completions.png)

You can change the reporting time range to be the previous or the current week, month, or quarter. When viewing the Goal Completion report, keep the following in mind:

- While segments are calculated retroactively, goals are not.
- New goals are tracked only after you add them, and they don't include visitors who joined the goal segment before it was defined as a goal. For example, imagine you have a segment created on 9/29 that was made into a goal on 10/2. Visitors that satisfied the condition of the goal between 9/29 and 10/2 aren’t accounted for as it wasn't considered a goal in that time frame.
- You can select filters from any that you create and from any preconfigured filters available on your site.

#### See Also

- [Report Categories](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_categories.htm&release=264.0.0&type=5 "Marketing Cloud Personalization provides reports that cover a number of categories. These reports provide metrics about user-focused activities, results and goal completions, customer visits and engagement, and metrics to help manage your Marketing Cloud Personalization product consumption.")
- [How to Access Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_access.htm&release=264.0.0&type=5 "Access Personalization reports to view sophisticated yet easy-to-understand analytics, statistics, and attribution metrics. By default, Personalization shows the Reports Dashboard as the first page.")
- [User Deletion Impact on Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_user_deletion_impact.htm&release=264.0.0&type=5 "In Marketing Cloud Personalization, some reports run on cumulative statistics, whereas others run on data that's aggregated across individual records. Because reports can use different data gathering or accumulation methods, natural reporting discrepancies can occur when individual records are deleted from the dataset.")