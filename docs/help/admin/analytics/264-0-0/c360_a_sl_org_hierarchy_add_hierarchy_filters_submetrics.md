---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 571824a2ddbe165446ccaedba5a404f77b6aa270a8cfca620d388cbd22986a91
title: Add Hierarchy Filters to Sub-Metrics (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_org_hierarchy_add_hierarchy_filters_submetrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_add_hierarchy_filters_submetrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d5292e5065e17cb0fc7a94b728b7a1eaa04ad0b9e8816127476daa07c799290
description: Use sub-metrics to provide additional granularity and track more detailed performance indicators scoped to specific teams or reporting lines in your organizational hierarchy.
products:
  - Data 360
release: "264"
---
# Add Hierarchy Filters to Sub-Metrics (Beta)

Use sub-metrics to provide additional granularity and track more detailed performance indicators scoped to specific teams or reporting lines in your organizational hierarchy.

- An organizational hierarchy needs be added to your semantic model. See [Add an Organizational Hierarchy to a Semantic Model (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_add_org_hierarchy_to_sdm.htm&release=264.0.0&type=5 "Add an organizational hierarchy to your semantic model to answer hierarchy-related analytics questions across your company's reporting structure such as \"What's my team's revenue?\" or \"How is my region performing?\", without requiring separate metric definitions for each level.").
- The parent metric should exist. See [Add Hierarchy Filters to Metrics (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_add_hierarchy_filters_metrics.htm&release=264.0.0&type=5 "After you add an organizational hierarchy to your semantic model, hierarchy levels become available as filter dimensions when you create or edit metrics, letting you scope a metric to specific branches of your organizational structure.") for setup instructions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Organizational Hierarchies in Tableau Semantics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A sub-metric breaks down the main metric into more specific, actionable data points. When an organizational hierarchy is present in the semantic model, you can filter sub-metrics by hierarchy level to show insights for specific teams or reporting lines.

1. In Data 360, on the **Semantic Layer** tab, select the **Metrics** tab.
2. Search for the metric that you want to add a sub-metric to.
3. From the options menu, select **Add Sub-Metric**.
4. From the filter options, select a hierarchy.
5. Preview the sub-metric result in the right panel to confirm the scoping.
    
    The preview shows the parent metric with the hierarchy filter applied.
6. Save the sub-metric.