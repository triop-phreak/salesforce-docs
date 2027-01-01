---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01c8d8a80ab63f4dc26eef87968cbf14134ce88d054fda0b8066057cf0ad7826
title: Copy and Paste Widgets Across Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_copy_paste_widgets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_copy_paste_widgets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8731b31ff5322fb4cef39b1d019da561c43dbeaf48cdd27cb6a31a063f273195
description: Copy widgets such as text and charts, then paste them in another dashboard and still keep the original widget orientation, styling, and queries.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Copy and Paste Widgets Across Dashboards

Copy widgets such as text and charts, then paste them in another dashboard and still keep the original widget orientation, styling, and queries.

1. To copy and paste one or more widgets, first select them. To select multiple widgets, use **Ctrl** or **Cmd**.
2. To copy widgets, use **Ctrl+c,** **Cmd+c**, or click the copy icon (![Copy icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_copy_icon.png)).
3. Paste widgets in the same dashboard or a different one.
    
    To paste, use **Ctrl+v**, **Cmd+v**, or click the paste icon (![Paste icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_paste_icon.png)). Pasted widgets keep their original layout, styling, and underlying queries.

Keep these considerations in mind when copying and pasting widgets.

- When you paste widgets in a dashboard with existing widgets, pasted widgets are placed in available space on the dashboard.
- When you copy and paste a text widget that contains query-based text, the query changes to plain text. However, you can duplicate a text widget in the same dashboard without changing query-based text to plain text.
- When you copy and paste a widget with a query that uses targeted faceting, faceting is removed. To keep targeted faceting in a widget, duplicate widgets instead.
- Bindings are resolved and changed to plain text when you paste a widget with a binding in another dashboard. Let’s say you use a toggle widget to show dynamic values in a text widget. For example, show sales revenue in a text widget based on country or region selections in a toggle widget. When you paste the text widget with the binding into another dashboard, the dynamic text becomes static. The static text shows the first row and column of data, such as “$25 K Sales in North America region”. To keep binding interactions in pasted widgets, use the advanced editor to recreate bindings with JSON.
- Query and widget IDs can change in pasted widgets.
- You can’t paste a reusable dashboard component multiple times in a dashboard.
- You can create dashboard components by copying and pasting widgets into a component in the Component Designer. However, you can’t copy a component widget into the Component Designer.
- Start value settings in pasted widgets are present when queries in the target dashboard don’t have start values defined. If the target dashboard uses initial values for the same queries as the pasted widget, start values aren’t available in the pasted widget.

- **[Manage Widgets on a Page](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_pages_widgets_manage.htm&release=264.0.0&type=5)**  
    You can move widgets to another page. To share them and their queries across pages, add them to other pages. If you no longer need a widget, delete it from the page.