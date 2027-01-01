---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70d31377b64666e255782608188298d0af76eda389f328e3ce5fb77f607408fc
title: Add a Link Widget to Link to Other Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_link_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_link_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f97e2b0e247ce41b8c3236fc56a7f8adfafccf8fd77be5373e34ca058bfd4288
description: Take dashboard viewers straight to where they need to go with links to specific assets, like dashboards, pages, queries, lenses, and even web pages. You can also use links to create analysis paths for users to follow, helping them navigate your analytics app, or to perform mass quick actions on record lists.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a Link Widget to Link to Other Assets

Take dashboard viewers straight to where they need to go with links to specific assets, like dashboards, pages, queries, lenses, and even web pages. You can also use links to create analysis paths for users to follow, helping them navigate your analytics app, or to perform mass quick actions on record lists.

In the CRM Analytics Studio, clicking a link widget in a dashboard opens the link in a new tab. In presentation mode and in the Analytics tab (in Lightning Experience or Salesforce Classic), the link opens in the same window. For embedded dashboards, you can set a link to open in the same or new window.

1. Drag the link widget to the dashboard canvas.
2. To change the widget properties, select the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
    
    ![Dashboard with a link widget. The widget properties show in the panel on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_link_in_dashboard.png)
3. In the Text field, enter the label that appears on the link widget.
4. In the Link To field, select whether you want to link to a query, lens, dashboard, page, URL, or mass action, and then select the asset.
    
    If you link to a dashboard that has multiple pages, you can specify which page to view when the dashboard first opens.
    
    1. To pass global filters and selection-based filters (also called facets) to a linked CRM Analytics asset, select **Apply Selections and Filters**.
        
        CRM Analytics passes selections in chart, list, toggle, range, and date widgets as selections in the linked asset if they apply. For example, you select North America in a list widget based on the Region dataset field. CRM Analytics applies that same selection to faceted queries in the linked dashboard that have a grouping based on the Region field in the same dataset.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note A selection is applied to a query in the linked dashboard only if the selected value exists in the initial result set for that query. If your selection isn’t applied, try increasing the limit for the query in the linked dashboard so that the value can be found.
        
        CRM Analytics passes global filters as filters to a linked asset as long as the filters apply. CRM Analytics ignores a global filter if the linked asset doesn’t use the dataset that the global filter is defined on. If the global filter is locked and the incoming filter is defined on the same field, CRM Analytics ignores the incoming filter. If it’s unlocked, the incoming filter overrides the global filter defined in the dashboard.
        
        When you open a linked dashboard, the passed global filters appear as external filters. To view the external filters, click ![External Filters button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_external_filters_button.png) as highlighted in the screenshot. The External Filters panel shows filters passed from linked dashboards (and filters preconfigured in embedded dashboards). You can remove external filters while viewing the dashboard.
        
        ![The filte button is at the top of the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_global_filters_passed_in_linked_dashboards.png)
        
        To pass a filter selection to a linked asset, the asset must contain a query based on the same dataset and grouping used to define the filter.
        
        ![The Austraila and Belgium selections in the source dashboard are passed as selections in the target dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_link_widget_selections_passing.png)
        
        To pass a filter selection based on a custom query to a linked asset, the custom query must be linked to the dataset using a data source connection. Also, the linked asset must contain a query based on the same dataset and grouping used to define the data source connection.
        
        ![The India and Mexico selections in the source dashboard are passed as selections in the target dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_link_widget_static_selections_passing.png)
    2. If the link is to a URL, enter the following properties.
        
        - **Destination**: Enter the full URL. The URL field supports http, https, relative links, and dynamic links with bindings. It doesn’t support passing Salesforce parameters in the URL, like Salesforce object or CRM Analytics dataset fields.
        - **Link Tooltip**: Enter a description of the link or the URL so users know where the link takes them.
        
        ![When you link to a URL, specify the URL, it's tooltip, and the text that appears when you hover over the link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_link_properties_url.png)
        
        To create a relative link, enter a valid URL that starts with a slash. For example, use `/lightning/o/Account/list?filterName=Recent` to open recently viewed accounts in Lightning Experience.
        
        To create a dynamic link, click **Advanced Editor** in the link widget properties panel. Edit the JSON to add the `destinationLink` with a `url` parameter that is a binding. The binding must be for an existing step that contains valid URL values. An example binding is `{{cell(step_1.selection, 0, "url").asString()}}`, where `url` is a valid URL.
        
        ![To create a dynamic link, specify a valid binding as the destinationLink url value in the Advanced Editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_link_widget_dynamic.png)
    3. If the link is for a mass action, see [Configure Mass Quick Actions on Multiple Salesforce Records from CRM Analytics Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_configure_mass_actions.htm&type=5&language=en_US) for configuration steps.
5. To customize the appearance of the widget, set the widget properties.
6. To preview your changes to the dashboard, click the Preview button.
7. Save the dashboard.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")