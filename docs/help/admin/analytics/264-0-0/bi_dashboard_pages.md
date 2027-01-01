---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24cf5edb8f485bdb7b23ba5e08043ddba3a995a051c59ddf0f968894093b95d4
title: Create Dashboard Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b296d4e3dcf0089561aac89475c0bbb4a5eaceaa07e7bd513838d109f8f0ed8b
description: Make the information on a dashboard easier to digest by chunking the content into multiple pages. And with fewer queries per page, dashboard performance increases. With pages, you can tell a story by creating a dynamic pathway through your dashboard. Depending on how you lay out your pages, you can also create some cool effects as you transition from one page to the next.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create Dashboard Pages

Make the information on a dashboard easier to digest by chunking the content into multiple pages. And with fewer queries per page, dashboard performance increases. With pages, you can tell a story by creating a dynamic pathway through your dashboard. Depending on how you lay out your pages, you can also create some cool effects as you transition from one page to the next.

Share widgets, queries, global filters, and selections across pages to keep the same focus as you go from one page to the next. For example, a selection in one page also filters the results of the other pages.

Pages apply to the layout in which they’re created. When you create a layout, all pages in the current layout are copied to the new layout.

1. To add another page, click ![Add Page button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_pages_addPage.png).
    
    Each page appears as a separate tab. You can add up to 20 pages per dashboard. When you preview a page, it looks just like a dashboard.
2. Click ![Page Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_pages_actionButton.png) next to a page to configure it, like rename it or hide it from the navigation widget when a user views the dashboard.
    
    ![The dropdown arrow opens the page actions menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_pages_pageActions.png)
3. To enable pages to link to each other, add a navigation widget that contains a tab for each visible page.
    
    When a navigation widget is added, mobile users can no longer swipe to access other pages—they must use the navigation widget.
    
    ![When you select an option in the navigation widget, the corresponding page appears.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_pages_collapseSectionsWithNavWidget.gif)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you don’t add a navigation widget, mobile app users swipe to get to the next page. Use the **Move Left** and **Move Right** actions to reorder the pages.
4. To create a path for viewers to navigate to a specific page, add a link widget. In the link widget properties, you can link to a dashboard, page, query, lens, or web page.
    
    ![Set the Link To and Page link widget properties to link to a page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_global_filters_link_to_page.png)
5. To share widgets on other pages, select the widgets, click **Add to Page**, and then specify the pages.
    
    For example, use it to add the navigation widget to all pages. When you use the Add to Page option to add a widget to another page, you add an instance of the same widget to the page. Basically the widget is shared across both pages, making it easier to maintain. The styling properties you set for the widget reflects across all pages.
    
    ![When you select a widget in a dashboard with multiple page, the Move to Page and Add to Page widget action buttons are available.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_pages_MoveAddWidgets.png)
6. If needed, repeat these steps to set up pages for other layouts.
7. Save the dashboard to save changes to pages. When you save the new version, enter a brief description of the changes in the **Version History** field. The description can help you remember what’s unique about this version of the dashboard in case you want to restore this version after you make changes and save a new version. For example, enter Added Pages.

#### See Also

- [Organize Dashboard Pages with Visual Hierarchy](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_visual_hierarchy.htm&release=264.0.0&type=5 "Arrange each dashboard page so that users read it in a natural order, from the big picture to the detail.")