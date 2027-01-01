---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b4ca4a8d55290c5f8d7a2e55721189af706809eed6a2bc7f8d5b6ca145f4d5f
title: Manage Widgets on a Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_pages_widgets_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_pages_widgets_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 918a9f10e3d8e82c60b41f653f7f1853eefb4855cb94635fa4eba077e37a0141
description: You can move widgets to another page. To share them and their queries across pages, add them to other pages. If you no longer need a widget, delete it from the page.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Manage Widgets on a Page

You can move widgets to another page. To share them and their queries across pages, add them to other pages. If you no longer need a widget, delete it from the page.

1. To move a widget to another page, select the widget, click **Move/Add** in the widget actions menu, and then click **Move to Page**.
    
    ![The Add to Page button is in the widget actions menu at the bottom of the designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_pages_add_move_widget.png)
2. To add a widget to another page, select **Add to Page**.
    
    When you add a widget from one page to another, CRM Analytics adds an instance of the same widget. If you change a widget property on one page, it affects all instances on other pages. If a widget is used in multiple pages, dashboard designer highlights the widget in purple and adds a banner in the right pane when you select it.
    
    ![The purple banner appears at the top of the right pane that shows the widget and step properties for the selected widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_widget_used_multiple_times.png)
3. To make a widget work independently from other instances, select the widget, and then click **Unlink** in the banner.
4. To delete a widget from the page, select the widget, and then press the Delete key.
    
    If you delete a widget from a page:
    
    - and the widget is used in other pages, CRM Analytics removes the widget only from the current page.
    - and the widget isn’t used in other pages but is used in other layouts, CRM Analytics removes it from the page and current layout.
    - and the widget isn’t used in other pages or layouts, CRM Analytics deletes it from the dashboard.
5. To save your changes, save the dashboard.