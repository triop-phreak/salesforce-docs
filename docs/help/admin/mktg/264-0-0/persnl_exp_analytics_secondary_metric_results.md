---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02e798a33a97d52a6aa2a1648ad6e8f71b204cf176c757fb44f51615a4f27220
title: Secondary Metric Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_analytics_secondary_metric_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_secondary_metric_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9005eb3ca0a7ffa22f78a9161c9f14d5b1d296cfda6066bb4b9759694052b3a3
description: The last section of the dashboard shows results specific to any secondary metric selected for the experiment. These results show more information about individual activity related to the experiment, but don’t directly determine the experiment's winner.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Secondary Metric Results

The last section of the dashboard shows results specific to any secondary metric selected for the experiment. These results show more information about individual activity related to the experiment, but don’t directly determine the experiment's winner.

Metric analysis focuses on content and conversion rate, providing totals, lift (difference), and chance-to-win metrics. Select individual metric tabs to view results for each secondary metric.

 
| Column | Description |
| --- | --- |
| Cohorts | The names of each experiment cohort. |
| Personalizer | The name of the recommender tested for this cohort. If a recommender isn’t used for a cohort, the Personalizer table cell is left blank. |
| User-Defined Secondary Metrics | This column name varies depending on the secondary metrics selected for the experiment. A column is provided for each secondary metric you add to the experiment. |
| Lift | Percent difference of the tested metric when compared to the control or across all variation cohorts. A column for lift is provided for each metric. |
| Credible Interval | A credible interval is the probable range in which the true value of a metric falls, based on the observed data. |
| Chance to beat control | Probability that a cohort’s content is better than the control, based on the observed data. Multiple variation cohorts can beat the control. |
| Chance to beat all | Probability that a cohort’s content is better than every other content in the experiment, based on the observed data. Only one variation cohort can beat all. |

#### See Also

- [Experiment Summary](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_summary.htm&release=264.0.0&type=5 "The second section of the experiment dashboard shows the experiment summary metrics. These metrics provide participant totals for the control cohort and all variant cohorts. When compared against the control or against other variations (when no control is used), individual activity totals and lift values for each variant are provided as percent differences.")
- [Experiment Status and Controls](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_status_and_controls.htm&release=264.0.0&type=5 "The top of the dashboard provides status information for the experiment, along with controls for stopping, editing, or deleting the experiment.")
- [Primary Metric Results](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_primary_metric_results.htm&release=264.0.0&type=5 "The third section of the dashboard shows results specific to the primary metric selected for the experiment. Results for the primary metric determine the experiment's winner.")
- [Visualizing Experiment Performance](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_data_viz_tab.htm&release=264.0.0&type=5 "Review experiment performance, compare variations against your control variation, and see whether the experiment has a clear winner. The Data Visualization tab shows you which variations won and which need more data or a revised strategy.")
- [Troubleshooting Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_troubleshooting.htm&release=264.0.0&type=5 "Use the information in this section to supplement any experiment analytics errors.")