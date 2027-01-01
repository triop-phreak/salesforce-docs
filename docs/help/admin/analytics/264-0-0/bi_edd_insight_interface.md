---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f416601647568e6ae66dad6b7ee9dda74c4dfcaa6c1788153ffe95b508a36a6
title: Data Insights Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_insight_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfa438895d006a0e36d6c1778291f26854d9cadef6b7b9cf033142cc68857467
description: Learn how to navigate insights and become familiar with the user interface.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Insights Interface

Learn how to navigate insights and become familiar with the user interface.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Insight Summary Panels

Insight Summary Panels display a summation of model variables.

![Model insight summary panels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_insight_panels.png)

  
| Area | Name | Description |
| --- | --- | --- |
| 1 | Version Summary | Summary of data insights, including version comparison. |
| 2 | Insight Summary Panels | List of variables, ordered by importance, that positively or negatively impact a model. |

## Variable Insights

Each variable insight consists of these areas.

![Insight interface, showing six numbered areas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_insight_details.png)

  
| Area | Name | Description |
| --- | --- | --- |
| 1 | Sensitive Field Badge | Shield indicating variable has sensitive data. |
| 2 | Insight Title | Selected variable’s impact on story outcome. |
| 3 | Insight Chart | Insights based on the analysis of a dataset. |
| 4 | Version Update | Current version’s outcome average. |
| 5 | Bookmark Insight | Save the insight for future reference. |

If multiple insights are displayed, the insights are typically shown in this order.

- Single variable that best explains the variability in the outcome (best single predictor).
- Variable that with the previous variable most improves the explanatory power (best two-variable predictor).
- If appropriate, another variable that with the first variable improves the explanatory power.
- Next single variable that best explains the variability on its own (second-best single predictor).

## Variables Panel

Variables are conveniently ordered by importance. This section consists of these areas.

![Variables panel, showing five numbered areas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_variable_panel.png)

  
| Area | Name | Description |
| --- | --- | --- |
| 1 | Variable List | Listing of fields you are analyzing. |
| 2 | Search Box | Input field for searching variables or values. |
| 3 | Sensitive Fields Filter | Button that returns variables identified as sensitive. |
| 4 | Sensitive Fields Badge | Variables identified as carrying sensitive data. |
| 5 | Importance | The relative influence of the variable on the outcome. The higher the importance, the greater the impact. |

## Filter Selector

Surface insights by variable or value. This section consists of these areas.

![Filter selection, showing two numbered areas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_insights.png)

  
| Area | Name | Description |
| --- | --- | --- |
| 1 | Selected Variable | Chosen variable. |
| 2 | Filter Selector | Dropdown menu to select a value within the variable. |