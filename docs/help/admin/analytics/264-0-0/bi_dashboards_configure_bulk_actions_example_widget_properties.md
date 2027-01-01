---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 618ecf477bb641d0fa3e95a18eab4271b1564f501c929e530d50ae5190049d81
title: Assign Bulk Action to Table Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboards_configure_bulk_actions_example_widget_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_configure_bulk_actions_example_widget_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70036ed08dadbf6348c25b9ec22b2440bc060efff5841d90e350db5c8a2f94b4
description: Configure the table widget properties to expose the bulk action defined in the Visualforce page.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Assign Bulk Action to Table Widget

Configure the table widget properties to expose the bulk action defined in the Visualforce page.

1. Open the CRM Analytics dashboard that contains the table widget.
2. Edit the dashboard.
3. Select the table widget.
4. In the widget properties, select **Show custom action**.
5. Enter the following widget properties.
    
     
    | Property | Description |
    | --- | --- |
    | Custom Action Label | Label for the action in the action menu. |
    | Visualforce Page Name | API name of the Visualforce page. |
    | Visualforce Namespace Prefix | Optional. Namespace prefix specified for the Visualforce page. |
    
    ![Set the action properties in the table widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboards_bulk_action_config_table_widget_properties.png)
6. Save the dashboard.