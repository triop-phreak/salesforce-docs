---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a5c1e21dfea1605331655157676c81c5dc64d8b3f9c6571c4537361561aeca
title: Set Scalable Targets with Data-Defined Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_data_goal.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_data_goal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 228674137f7fdab22a4e56e31646d972cfcea91fc82e42025dc0ed105a0c8137
description: Create dynamic goals based on a measure in the semantic data model. When an analyst creates a metric in the semantic data model, users can apply filters and follow the sub-metric. Anyone who filters or follows a sub-metric inherits the data-defined goal, and Tableau automatically displays the goal that matches the metric’s filters and time period, if one is available. For example, you can create a data-defined goal based on the win rate measure. If the team has a data-defined goal for a win rate of 30%, and the West territory has its own goal of 28%, then users who filter the sub-metric to the West territory see the correct goal—28%. This way, users don’t need to create individual goals for each sub-metric, and your team stays in sync working towards the same goal.
products:
  - Cross Cloud
release: "264"
---
# Set Scalable Targets with Data-Defined Goals

Create dynamic goals based on a measure in the semantic data model. When an analyst creates a metric in the semantic data model, users can apply filters and follow the sub-metric. Anyone who filters or follows a sub-metric inherits the data-defined goal, and Tableau automatically displays the goal that matches the metric’s filters and time period, if one is available. For example, you can create a data-defined goal based on the win rate measure. If the team has a data-defined goal for a win rate of 30%, and the West territory has its own goal of 28%, then users who filter the sub-metric to the West territory see the correct goal—28%. This way, users don’t need to create individual goals for each sub-metric, and your team stays in sync working towards the same goal.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** Create a Tableau Next metric from a workspace in the semantic layer, or edit an existing metric. In the Data-Defined Goal, set the name, operator, measure, time dimension, granularity, and aggregation for your goal. When you choose a measure in the semantic data model, it serves as the reference for your goal.

![The New Metric modal set to the Create Goal page where a user can create a data-defined goal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_data_defined_goal.png)

#### See Also

- [_Salesforce Help_: Set Data-Defined Goals](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_goal.htm&language=en_US)