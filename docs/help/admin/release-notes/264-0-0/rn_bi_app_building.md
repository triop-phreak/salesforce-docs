---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ccdcbf5b605479e89b09ce17c2462cea92229123c2e45ce24057eaf26bb2ab1
title: Analytics Experience and Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_app_building.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_app_building.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5053d41f3cafc2f315872e8d6e11bd3970e75e40040fbdeaab97ba5c7b2c650
description: Keep users informed with scheduled email snapshots of CRM Analytics dashboards and widgets powered by Data 360 live datasets. Add Gantt charts to CRM Analytics lenses and dashboards to track activity schedules, task durations, and overlaps. Improve your chart readability with controls for segment gaps and borders.
products:
  - Cross Cloud
release: "264"
---
# Analytics Experience and Visualizations

Keep users informed with scheduled email snapshots of CRM Analytics dashboards and widgets powered by Data 360 live datasets. Add Gantt charts to CRM Analytics lenses and dashboards to track activity schedules, task durations, and overlaps. Improve your chart readability with controls for segment gaps and borders.

- **[Analyze Activities Across Time with Gantt Chart Visualizations](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_gantt_chart_type.htm&release=264.0.0&type=5)**  
    Add Gantt charts to CRM Analytics lenses and dashboards to track activity schedules, task durations, and overlaps. Gantt charts integrate with standard dashboard interactions like filtering and faceting, so you can analyze timelines alongside other visualizations. For dense timelines, use dimension separators and vertical grid lines for a cleaner view.
- **[Improve Chart Readability with Segment Gap and Border Controls](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_segment_border_gap.htm&release=264.0.0&type=5)**  
    Use segment gaps and borders for improved readability on charts that rely on color differences. For example, slices in a pie chart or stacked sections in a column can be difficult to read, especially in high-density charts. These chart enhancements add visual separation between adjacent segments to improve readability. Supported chart types include Bar, Column, Stacked Bar, Stacked Column, Funnel, and Pie. These options aren’t on by default, so your existing charts remain unchanged.
- **[Customize Data 360 Fields in CRM Analytics](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_edit_fields_dc_widgets.htm&release=264.0.0&type=5)**  
    Create consistent analytics experiences by customizing how Data 360 fields appear in CRM Analytics lenses and dashboards. Rename fields, edit field values, and assign chart colors for data lake objects, data model objects, and calculated insight objects. These customizations apply to all lenses and dashboards that use the data source without changing the underlying Data 360 data.
- **[Subscribe to Data 360 Live Widgets in CRM Analytics](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_email_subscriptions_data_cloud_live_connector.htm&release=264.0.0&type=5)**  
    Keep users informed with scheduled email snapshots of CRM Analytics dashboards and widgets powered by Data 360 live datasets. Choose hourly, daily, weekly, or monthly delivery, and set the delivery time and time zone to meet recipients’ needs. Recipients see only the data that they’re authorized to access based on their existing permissions. For example, a customer support manager can receive hourly email snapshots of a case escalation widget using Data 360 live data to stay informed about critical issues throughout the day without manually checking the dashboard.
- **[Protect Your Work with a Dedicated CRM Analytics Recycle Bin (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_recycle_bin_ga.htm&release=264.0.0&type=5)**  
    Safeguard your critical analytics by moving deleted dashboards and lenses to a dedicated recycle bin instead of losing them forever. View, manage, and restore these assets to their original state while automatically pausing associated subscriptions and notifications during the retention window.
- **[Expand Analytic Workflows with Increased Dashboard Page Limits](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_page_limit.htm&release=264.0.0&type=5)**  
    You can now request up to 30 pages within a single dashboard to support end-to-end guided workflows from high-level KPIs down to detail tables. Dashboards previously capped page counts at 20, requiring you to link separate dashboards together and duplicate filter configurations. You can now navigate multi-topic analytics without losing active filter selections.
- **[Customize Table Column Widgets with Flexible Column Visibility](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_table_column_edit.htm&release=264.0.0&type=5)**  
    Customize CRM Analytics table views by dynamically hiding and reordering columns. Adjust visible columns within the table widget to focus on relevant data without modifying the dashboard. Dashboard authors can also define specific column widths directly in the table during edit mode. Previously, table structures were fixed, which required multiple dashboard versions for different user needs.
- **[Share CRM Analytics Apps and Folders with More Users, Roles, and Public Groups](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_share_limit.htm&release=264.0.0&type=5)**  
    Manage access to CRM Analytics apps and folders by sharing them with up to 1,000 users, roles, and public groups combined. To stay within the limit, add roles or public groups instead of individual users.
- **[Share Embedded CRM Analytics Dashboards with Filters and Selections Intact](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_embed_share_url.htm&release=264.0.0&type=5)**  
    Copy a link from your embedded CRM Analytics dashboard and share it with your colleagues. Recipients open the same view with your filters, dashboard page, and widget selections. Previously, sharing a dashboard view sent recipients to Analytics Studio or to the default dashboard state.