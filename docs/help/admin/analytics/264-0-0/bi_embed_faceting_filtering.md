---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42603803b72b95012ebf22faa2da231568c31955c3f2767851d4360397dca549
title: Control How Filtering Works in Embedded Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_embed_faceting_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_embed_faceting_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d39e0cc4d66fd34846510905ca78389387e25062250b1bd457a5104edd9de20e
description: Use query faceting settings to control whether filters get applied to embedded dashboards. For example, to apply filters to a dashboard when it’s opened from a link widget, enable faceting in the underlying query.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Control How Filtering Works in Embedded Dashboards

Use query faceting settings to control whether filters get applied to embedded dashboards. For example, to apply filters to a dashboard when it’s opened from a link widget, enable faceting in the underlying query.

To apply filters to embedded dashboards, set faceting to **All**.

![Selecting All in Faceting dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_faceting_all_external_filters.png)

Filters aren’t applied to embedded dashboards when faceting in underlying queries is set to **Include**, **Exclude**, or **None**.

#### See Also

- [Filter Dashboard Results with Faceting](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_facet_flex.htm&release=264.0.0&type=5 "Faceting makes dashboards interactive. For example, select a sales region in a list widget and see accounts from that region in a table widget. When you enable faceting, selections made on chart, date, list, range, and toggle widgets automatically filter other widgets in the dashboard. You can also use targeted faceting to include or exclude specific queries from your faceting selections.")