---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6a61979f0d43ca36b513350c755cd3f01a5cba57fe0f123aaddd85b93fef819
title: Visualizing Experiment Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_analytics_data_viz_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_data_viz_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae8b34552a4610736555f8e2d11eb0e46b3026b91988db8fe6facd7374f7079c
description: Review experiment performance, compare variations against your control variation, and see whether the experiment has a clear winner. The Data Visualization tab shows you which variations won and which need more data or a revised strategy.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Visualizing Experiment Performance

Review experiment performance, compare variations against your control variation, and see whether the experiment has a clear winner. The Data Visualization tab shows you which variations won and which need more data or a revised strategy.

![The Data Visualization tab with summary cards, a Performance by Variation chart versus a baseline range, and a Winner Found badge.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_analytics_data_viz_tab.png)

## What You See

The Data Visualization tab includes:

 
| Component | Description |
| --- | --- |
| **Best Variation** | The variation with the highest average on the selected metric. |
| **Lift vs. Control** | How much better or worse the best variation performs compared to the control. |
| **Probability to Beat Control** | The likelihood (0–100%) that the best variation outperforms the control. |
| **Probability to Beat All** | The likelihood that the best variation outperforms all other variations. |
| **Metric picker** | Compares variations across different metrics. Selecting a metric updates the summary cards and chart to match. |
| **Performance by Variation chart** | Shows each variation's estimated performance range against your control variation's baseline. Variations to the right perform better; variations to the left perform worse. |
| **Daily Enrollment chart** | A stacked area chart showing how many participants joined each cohort per day, based on the allocation weights you set when you created the experiment. Flat, even bands confirm the experiment is distributing traffic as expected. |

## Interpret Results

The Performance by Variation chart shows a probability range for each variation, where the variation's true performance most likely falls based on the data collected so far:

 
| Component | Description |
| --- | --- |
| **95% Credible Interval** | The wide bar. The system is 95% confident that the true performance falls within this range. |
| **50% Credible Interval** | The narrow bar. This is the range where the true performance is most likely to be. |
| **Center dot (best estimate)** | The most probable performance value for this variation. |
| **Baseline range** | The gray background band marking your control variation's range. |

When a variation's range sits entirely to the right of the baseline range with no overlap, the system flags it as a winner:

- A green **Winner Found** badge means the system is confident a variation outperforms the control. Roll out this variation to all users.
- An orange **Inconclusive** badge means no variation delivered a significant impact. Run the experiment longer, or revise your strategy and test again.

#### See Also

- [Experiment Summary](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_summary.htm&release=264.0.0&type=5 "The second section of the experiment dashboard shows the experiment summary metrics. These metrics provide participant totals for the control cohort and all variant cohorts. When compared against the control or against other variations (when no control is used), individual activity totals and lift values for each variant are provided as percent differences.")
- [Experiment Status and Controls](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_status_and_controls.htm&release=264.0.0&type=5 "The top of the dashboard provides status information for the experiment, along with controls for stopping, editing, or deleting the experiment.")
- [Primary Metric Results](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_primary_metric_results.htm&release=264.0.0&type=5 "The third section of the dashboard shows results specific to the primary metric selected for the experiment. Results for the primary metric determine the experiment's winner.")
- [Secondary Metric Results](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_secondary_metric_results.htm&release=264.0.0&type=5 "The last section of the dashboard shows results specific to any secondary metric selected for the experiment. These results show more information about individual activity related to the experiment, but don’t directly determine the experiment's winner.")
- [Troubleshooting Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_troubleshooting.htm&release=264.0.0&type=5 "Use the information in this section to supplement any experiment analytics errors.")