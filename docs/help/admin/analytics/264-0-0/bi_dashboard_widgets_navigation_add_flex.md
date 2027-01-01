---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faf969703bff81847dface38b1faa94ad9effd6f7537cd90bf77466ade8df6e6
title: Add a Navigation Widget to Access Dashboard Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_navigation_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_navigation_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b66ba28d7174dbedb6bff65e89a1faf8787acb22de177951621e74a78d671bf
description: Give dashboard viewers an easy way to navigate dashboard pages with a navigation widget. Reuse your navigation widget for a consistent look across dashboard pages.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a Navigation Widget to Access Dashboard Pages

Give dashboard viewers an easy way to navigate dashboard pages with a navigation widget. Reuse your navigation widget for a consistent look across dashboard pages.

For example, here’s a navigation widget that provides access to each of the 5 defined pages.

![When you select an option in the navigation widget, the corresponding page appears.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_pages_collapseSectionsWithNavWidget.gif)

1. Drag the navigation widget to the dashboard canvas.
    
    The widget shows all pages in the dashboard. The underlined page in the widget is the one that you’re currently viewing.
    
    ![The widget shows all dashboard pages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_navigation.png)
2. To hide a page while viewing the dashboard, click ![Dropdown arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dropdown_arrow_page_menu.png) and then **Hide from Navigation**.
    
    Dashboard viewers see only visible pages. The link to the hidden page remains hidden from the navigation widget until you show it again.
    
    ![Hide from Navigation option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_navigation_hidePage.png)
3. From the same page menu, you can also move, rename, clone, and delete pages.
    
    The order of the page tabs determines the order of the page links in the navigation widget.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)
    
    Tip To avoid truncation, keep page names short.
4. To set the widget properties, select the navigation widget.
    
    For example, set the styling properties for all page links in the “General” section, except the selected page’s link. Set that under the “Selected Tab Style” section. You can choose different styling for the selected page to indicate which page is selected while viewing the dashboard.
    
    ![Set styling for all links in the "General" widget properties, except for the selected page's styling, which you set in the "Selected Tab Style" section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_navigation_properties.png)
5. To enable navigation from all pages, select the navigation widget that you created on this page and use the **Add to Page** action to add it to other pages.
    
    Using **Add to Page** ensures that all of the styling properties are consistent across pages.
    
    ![Select Move/Add to access the options to move and add and move the widget to other pages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_navigation_addToPage.png)
6. To preview your changes to the dashboard, click the Preview button.
7. Save the dashboard.