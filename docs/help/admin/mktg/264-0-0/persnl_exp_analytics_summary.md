---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb826a2c33e43e799d4211d7bc7144e1ca69c864b8508e32aba3a61a4925eb15
title: Experiment Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_analytics_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec5d3fd85807e4c52d3735973b2952ca95087f7c58f1a2f5f21ad1b1e5367391
description: The second section of the experiment dashboard shows the experiment summary metrics. These metrics provide participant totals for the control cohort and all variant cohorts. When compared against the control or against other variations (when no control is used), individual activity totals and lift values for each variant are provided as percent differences.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Experiment Summary

The second section of the experiment dashboard shows the experiment summary metrics. These metrics provide participant totals for the control cohort and all variant cohorts. When compared against the control or against other variations (when no control is used), individual activity totals and lift values for each variant are provided as percent differences.

 
| Column | Description |
| --- | --- |
| Cohorts | The names of each experiment cohort. |
| Personalizer | The name of the recommender tested for this cohort. If a recommender isn’t used for a cohort, the Personalizer table cell is left blank. |
| Number of Individuals | Total number of individuals selected to participate in this cohort. |
| User-Defined Metric | This column name varies depending on the metric defined for the experiment. For example, this column can report revenue or recommendation click-through rate. |
| Lift | Percent difference of the tested metric when compared to the control or across all variation cohorts. |
| Chance to beat control | Probability that a cohort’s content is better than the control, based on the observed data. Multiple variation cohorts can beat the control. This column applies only to the primary metric. |
| Chance to beat all | Probability that a cohort’s content is better than every other content in the experiment, based on the observed data. Only one variation cohort can beat all. This column appears only when no control is configured for the experiment. |

#### See Also

- [Experiment Status and Controls](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_status_and_controls.htm&release=264.0.0&type=5 "The top of the dashboard provides status information for the experiment, along with controls for stopping, editing, or deleting the experiment.")
- [Primary Metric Results](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_primary_metric_results.htm&release=264.0.0&type=5 "The third section of the dashboard shows results specific to the primary metric selected for the experiment. Results for the primary metric determine the experiment's winner.")
- [Secondary Metric Results](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_secondary_metric_results.htm&release=264.0.0&type=5 "The last section of the dashboard shows results specific to any secondary metric selected for the experiment. These results show more information about individual activity related to the experiment, but don’t directly determine the experiment's winner.")
- [Visualizing Experiment Performance](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_data_viz_tab.htm&release=264.0.0&type=5 "Review experiment performance, compare variations against your control variation, and see whether the experiment has a clear winner. The Data Visualization tab shows you which variations won and which need more data or a revised strategy.")
- [Troubleshooting Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_troubleshooting.htm&release=264.0.0&type=5 "Use the information in this section to supplement any experiment analytics errors.")