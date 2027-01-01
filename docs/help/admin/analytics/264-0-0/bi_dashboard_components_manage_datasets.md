---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58593ce87abf993829cd9ffe8c18dca90d49a5c9fee84acf8ac985c1bc7fc2f7
title: Manage Datasets in Dashboard Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_components_manage_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_manage_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c8a1b41da38f460a33316d558d51bafe52166b8ea9c1c10a200ecdd1b035f6d
description: You can control whether components inherit data source linking from the dashboard in which the component is created.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Manage Datasets in Dashboard Components

You can control whether components inherit data source linking from the dashboard in which the component is created.

To manage data filtering and faceting in a component, select a component and then select or deselect the **Allow Filtering and Faceting** check box.

When selected, filtering and faceting is available in both the dashboard and components in the dashboard. When deselected, filtering and faceting is available in the dashboard only.

Keep these considerations in mind when managing components and datasets.

- Components follow all dashboard-level data viewing, editing, and security rules.
- You can use data source linking to facet data in components the same way you facet data in dashboards. Use the dashboard designer to link datasets in components.
- Component access is based on app access. If you have access to an app, you also have access to components and datasets in that app.
- Components saved in a private app aren't available to other users or public apps, which means the component can be used in other apps, but its contents are visible only by you.

#### See Also

- [Create and Reuse Dashboard Components](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_create.htm&release=264.0.0&type=5 "Use dashboard components to manage and reuse groups of charts, tables, filters, text, and more in multiple dashboards.")
- [Configure Cross-Dataset Faceting with Connected Data Sources](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_data_source_connections.htm&release=264.0.0&type=5 "By default, queries from the same dataset are faceted—automatically filtering each other. To facet queries from different datasets or even custom queries in the dashboard designer, connect them using common fields between them.")