---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da1e0005bbae4dffacb53a0510c5ec07345b195af57b7deb046fbf86c5b6c0e2
title: Manage Global Filters in Dashboard Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_components_global_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_global_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e26441cc1174c90a3b62afff6073706e2dbd2b93726b6d386de78910e71092e7
description: Global filters let you apply the same filter to multiple queries in a dashboard, or components in a dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Manage Global Filters in Dashboard Components

Global filters let you apply the same filter to multiple queries in a dashboard, or components in a dashboard.

To manage global filters in components, click the global filters icon (![Global filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_global_filter_icon.png)), then select **COMPONENT** in the sidebar.

When components and dashboards contain global filters that use the same field, dashboard global filters override global filters in components.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note If two components in the same dashboard have global filters on the same field, the filter applied is based on the alphanumeric order of the components’ API names. For example, a global filter in a component with a name “corporate\_info\_1” takes precedence over a global filter in a component named “corporate\_info\_2”. To change which global filter is used in components, clone and rename the component with the global filter you want applied. Make sure the component’s API name precedes other component API names in alphanumeric order.

#### See Also

- [Create and Reuse Dashboard Components](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_create.htm&release=264.0.0&type=5 "Use dashboard components to manage and reuse groups of charts, tables, filters, text, and more in multiple dashboards.")