---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a2bb03fb2015bec26c569e5a8da44f203e7e6d62079228cf6fd896dcabe074c
title: Add Hierarchy Filters to Metrics (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_org_hierarchy_add_hierarchy_filters_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_add_hierarchy_filters_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a868e3cdf2be911d8ab5cfa39ddbe8f0b53829759f4f172e86748b15b1ff1866
description: After you add an organizational hierarchy to your semantic model, hierarchy levels become available as filter dimensions when you create or edit metrics, letting you scope a metric to specific branches of your organizational structure.
products:
  - Data 360
release: "264"
---
# Add Hierarchy Filters to Metrics (Beta)

After you add an organizational hierarchy to your semantic model, hierarchy levels become available as filter dimensions when you create or edit metrics, letting you scope a metric to specific branches of your organizational structure.

- An organizational hierarchy must be added to your semantic model. See [Add an Organizational Hierarchy to a Semantic Model (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_add_org_hierarchy_to_sdm.htm&release=264.0.0&type=5 "Add an organizational hierarchy to your semantic model to answer hierarchy-related analytics questions across your company's reporting structure such as \"What's my team's revenue?\" or \"How is my region performing?\", without requiring separate metric definitions for each level.").
- You must have permission to create or edit metrics. For basics on creating metrics, see [Create a Metric for a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Organizational Hierarchies in Tableau Semantics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Using organizational hierarchy in metrics, a single metric definition serves everyone. On the Metric Details page, users can apply hierarchy filters to scope data based on their needs. For example, a manager can filter by "My Team" to see rolled-up totals for their reports, or an individual contributor can filter to see only their own data.

1. Add the organizational hierarchy (Role or Manager) to your semantic model.
2. Choose **New** | **Metric**.
3. Complete the **Details** and **Value** steps as you would for any metric (name, measure, filters, time dimension).
4. On the **Additional Dimensions** step, select the **Select dimensions** field.
    
    ![Add Hierarchy Filters to Metrics (Additional Dimensions)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_add_metrics.png)
    
    Your organizational hierarchy appears under an **Organizational Hierarchy** group heading. Select your hierarchy (for example, **Manager**) to add it as a dimension. Note that organizational hierarchy dimensions are not available in the insights step. Insights based on hierarchy data aren't supported.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)
    
    Note Only hierarchies configured in your semantic model appear in the list. You can add one hierarchy type per semantic model.

You can now filter this metric by the organizational hierarchy on the Metric detail page. For example, you can select a specific manager or "My Team" to see aggregated data for their subordinates.