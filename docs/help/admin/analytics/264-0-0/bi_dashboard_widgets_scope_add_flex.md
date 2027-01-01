---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd5d9226a4baed8a66142a3090ebd1dc042079c3bc516f7cefad30c849f92041
title: Add a Global Filter Panel Widget to Filter Data from the Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_scope_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_scope_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b1858492ae04d905bcb2c4c025cf0de5977180dc792e7ef47429a93eb2d4990
description: The panel can contain single or multiple global filters. Use a global filter to apply the same filter to multiple queries in the dashboard. For example, a dashboard has two charts comparing two sales reps’ performance. To compare apples to apples, both charts must have the same filters. When possible, use a global filter instead of a selection-based filter to improve dashboard performance. If configured, users can change a global filter while viewing the dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a Global Filter Panel Widget to Filter Data from the Dashboard

The panel can contain single or multiple global filters. Use a global filter to apply the same filter to multiple queries in the dashboard. For example, a dashboard has two charts comparing two sales reps’ performance. To compare apples to apples, both charts must have the same filters. When possible, use a global filter instead of a selection-based filter to improve dashboard performance. If configured, users can change a global filter while viewing the dashboard.

Each global filter must be based on a single measure, dimension, or date field. You can’t create a composite filter based on multiple fields, like Region=“West” and Industry= “CPG.”

If multiple datasets are linked using a data source connection, only one of the common fields used in the connection can be included in a global filter. If you include multiple common fields, they can generate redundant, conflicting filters and not work properly. For example, you connect the Opportunity dataset using the Account.Name field to the Account dataset using the corresponding Name field. To filter based on account name, add one global filter based on either Account.Name from the Opportunity dataset or Name from the Account dataset. Because the datasets are connected, the global filter applies to both datasets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Global filters can’t be used in interactions. Rather, it’s recommended to use a single filter widget in an interaction when you want to filter data in another dataset.

Global filters only apply to widgets that accept them. To apply global filters to a widget, select **Apply global filters** in the query properties of the widget. By default, CRM Analytics applies global filters to all widgets that have queries based on the same dataset or connected data sources.

1. Drag the global filter panel widget to the dashboard canvas.
    
    An empty panel appears in the designer.
    
    ![The empty panel shows the default title "Filters" and has a plus-sign button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_global_filter_panel.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If the dashboard contains a global filter created before Winter ’18, a pop-up message asks if you want CRM Analytics to convert it to the new version. If you agree, CRM Analytics converts all global filters to the new design, showing all global filters in a panel. During the conversion, CRM Analytics doesn’t add unsupported global filters to the new global filter panel widget. Unsupported global filters are composite filters and invalid ones that reference datasets or fields that don’t exist. If you don’t convert to the new design, you can continue to use the legacy global filter, but can’t add global filters to the dashboard.
2. To add a global filter to the panel:
    1. In the global filter panel widget, click ![Add Global Filter button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_global_filter_add_button.png).
    2. Select a dataset field and click **Create**.
        
        To use a different dataset, click **Change Dataset**.
    3. Select the filter operator and field values.
        
        These filters apply when a user opens the dashboard.
        
        ![Global filter settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_filter_widget_panel_filter_options.png)
    4. To prevent users viewing the dashboard from changing the global filter, select **Locked**.
        
        The Locked option also ensures that incoming filters passed from a linked dashboard don’t override the global filter. If the global filter is locked and the incoming filter is defined on the same field, CRM Analytics ignores the incoming filter. If it’s unlocked, the incoming filter overrides the global filter defined in the dashboard.
    5. To limit the global filter’s picklist values based on selections in other global filters, select **Dependent**.
        
        For example, you select an opportunity in the Opportunity Name global filter. Only products sold in the selected opportunity appear in the Product Name global filter picklist. The Dependent option applies to global filters that use the same dataset or a connected data source.
    6. Click **Apply**.
3. To change the widget properties, click the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
4. To customize the appearance of the widget, set the widget properties.
    
    When you set a property, the widget immediately shows the effects of your change.
5. To edit a global filter in the panel, access the global filter panel by clicking the ![Global filter button, appears at the top of all dashboards to access global filter panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_external_filters_button.png) icon at the top of the dashboard.
    
    For example, you can edit a global filter to change the selections.
6. To delete a global filter from the panel, click ![Delete Global Filter button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_global_filter_delete.png).
7. To delete all global filters from the dashboard, click **Delete All Global Filters** button in the Global Filters panel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you delete the global filter panel widget, CRM Analytics removes the panel from the dashboard, but the global filters still apply. To delete the global filters later, use the global filter property panel.
8. To preview your changes to the dashboard, click the Preview button.
9. Save the dashboard.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")
- [Query Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_properties_flex.htm&release=264.0.0&type=5 "Query properties define the query that returns results to display in the widget. These properties also specify how the widget behaves and interacts with other widgets in the CRM Analytics dashboard. The properties apply to dashboards created in the dashboard designer only.")
- [Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5 "Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.")