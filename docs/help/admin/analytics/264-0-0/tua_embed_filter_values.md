---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1781e4d83811a31cf9f851a5550032cca5219f3cd95062b26b53fd8f4dd6404
title: Filter Values for Embedded Visualizations, Dashboards, and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_embed_filter_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_embed_filter_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8702a37f13ed5e34afe17db824449b7927482dc6b762672d4d59dc7e47e473a8
description: Create filters for embedded Tableau Next visualizations, dashboards, and metrics with the filter builder to show relevant embedded content. You can use the builder to set dynamic or static values in the filter when the visualization, dashboard, or metric renders. On a record page, you can also base filter values on the page context, such as account ID, or specify static values so that the embedded content shows only relevant data.
products:
  - Tableau Next
release: "264"
---
# Filter Values for Embedded Visualizations, Dashboards, and Metrics

Create filters for embedded Tableau Next visualizations, dashboards, and metrics with the filter builder to show relevant embedded content. You can use the builder to set dynamic or static values in the filter when the visualization, dashboard, or metric renders. On a record page, you can also base filter values on the page context, such as account ID, or specify static values so that the embedded content shows only relevant data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

## Record Value

When you select **Record Value** as the filter value type on a record page, you are using a record value to provide the filter value in context of the current record. This makes the filter dynamic to the record being viewed by the user.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example Filter the dashboard data where the City field in the data model equals the Billing City value of the current record.

![The filter builder with Record Value selected so the data is filtered by City equals the Billing City value of the current record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_embed_filter_record_value.png)

## Static Value

When you select **Static Value** as the filter value type on a record page, you are using one or more static values for the filter value regardless of the user or the record context.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example Filter the dashboard data where the City field in the data model equals Aberdeen or Abilene.

![The filter builder with Static Value selected so the data is filtered by City equals Aberdene or Abilene.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_embed_filter_static_value.png)