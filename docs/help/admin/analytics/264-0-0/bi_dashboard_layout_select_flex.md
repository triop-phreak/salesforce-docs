---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 495eda537a3c9422a824ccc10330b24045a282017fc7979eb21e5c1329818f42
title: Generate Unique CRM Analytics Dashboard Layouts for Different Devices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_layout_select_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_layout_select_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a10ad482df2089d0acf5c57cb41a1d3ce41077322092fead2ed34d04cfa92624
description: After you add widgets to a dashboard, optimize it for viewing on smaller screens. For example, remove widgets from a layout for on-the-go mobile users, and rearrange widgets for users with tablet-sized screens.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Generate Unique CRM Analytics Dashboard Layouts for Different Devices

After you add widgets to a dashboard, optimize it for viewing on smaller screens. For example, remove widgets from a layout for on-the-go mobile users, and rearrange widgets for users with tablet-sized screens.

When you generate a new layout, widgets from the currently selected layout can be automatically added to the new layout or you can add widgets manually. If the current layout contains multiple pages, CRM Analytics also copies the pages to the new layout. You can also add and rearrange widgets in one layout without affecting other layouts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Use Manage Layouts to enable or disable synchronization between layouts.

![Manage layout screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_layout_select_flex.png)

1. Open a dashboard.
2. To create a layout, click **Add Layout** (1). To open an existing layout, select it from the list (2).
    
    ![Dashboard layout menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_layout_create_select.png)
3. Add and rearrange widgets, and choose other layout properties. The designer updates the preview in real time so that you can see how your changes affect the display.
    
    General
    
    Set the layout name, grid settings, and background color. The designer previews the dashboard and layout based on the layout property settings.
    
    Device
    
    Specify information about the devices that can use this layout. For more information about how CRM Analytics uses these properties to choose the right layout, see [Rules for Choosing a Layout for a Device](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_layout_rules.htm&release=264.0.0&type=5 "If multiple layouts are defined for a dashboard, CRM Analytics chooses the optimal layout when displaying the dashboard on a device. To determine the optimal layout, CRM Analytics uses the device properties specified for each layout.").
    
    Background Image
    
    To apply a background image to the entire dashboard when this layout is used, enter the details about the background image. You don’t have to include a background image.
    
    Unused Widgets
    
    To add an unused widget to the layout, drag the widget from the Unused Widgets section to the canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note CRM Analytics also adds the widget to other layouts if layout synchronization is on and the layouts were created with Copy Content enabled.
    
    Theme
    
    Themes enable you to create and apply aesthetic properties for dashboard widgets all at once. For more information, see [Manage Widget Properties with Themes](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_theme.htm&release=264.0.0&type=5 "Themes enable you to create and apply uniform color and style properties for dashboard widgets.").
4. To save your layout changes, save the dashboard.
    
    To edit a layout name or delete a layout, click **Manage Layouts**.

- **[Layout Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_layout_properties_flex.htm&release=264.0.0&type=5)**  
    Layout properties specify the layout name, designer grid settings, background settings, and requirements for devices that can use this layout. The properties apply only to dashboards created in the dashboard designer.
- **[Rules for Choosing a Layout for a Device](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_layout_rules.htm&release=264.0.0&type=5)**  
    If multiple layouts are defined for a dashboard, CRM Analytics chooses the optimal layout when displaying the dashboard on a device. To determine the optimal layout, CRM Analytics uses the device properties specified for each layout.
- **[Manage Widget Properties with Themes](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_theme.htm&release=264.0.0&type=5)**  
    Themes enable you to create and apply uniform color and style properties for dashboard widgets.