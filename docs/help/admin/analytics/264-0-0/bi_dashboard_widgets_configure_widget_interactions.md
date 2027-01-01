---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 661ddf12713b04e4026f9e1825bdfb75c3df31628963fd1ad13f8c8be0bba78b
title: Add a Dynamic Interaction to a Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_configure_widget_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_configure_widget_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 508c0d6d19318c76906f8bf9269876fec20f8a4af5ec09f669a6b943ac78fb0f
description: You can connect a user action to a dashboard action. For example, when you select a bar in an overview chart, a dashboard page with the details of the selection opens. You can create an interaction for a chart, container, image, number, repeater, table, and text widget.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add a Dynamic Interaction to a Widget

You can connect a user action to a dashboard action. For example, when you select a bar in an overview chart, a dashboard page with the details of the selection opens. You can create an interaction for a chart, container, image, number, repeater, table, and text widget.

1. To edit the dashboard, click ![Edit button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_icon_edit_widget.png) and select the widget.
2. In the right panel, click **Interaction**.
3. Click **Create Interaction**.
4. Select the interaction.
5. For Event, select the type of action that triggers the interaction, such as selecting a row or clicking the widget.
    
    You can’t create a select event for a container, image, number, or text widget.
6. Click **Add Action**.
    
    A widget can have multiple actions. When more than one action exists, the actions are performed sequentially when you click or select the item.
7. From the Action dropdown, select **Navigate to**.
    
    ![The Navigate To action settings for the interaction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_interactions_action_panel.png)
    
    1. For Link To, select the destination to link to, such as a dashboard, lens, or page.
        
        A layout page is available only if the dashboard has more than one page. To navigate between dashboard pages, add a Back button on the destination page so that you can return to the overview page.
    2. If the destination is a page, select **Go back on deselect**.
        
        This setting controls whether navigation takes you back to the original page when the selection is removed.
    3. Select the destination. The options are based on your Link To selection.
8. From the Action dropdown, select **Return to Initial View**, and then select **Return to initial view** for Reset.
    
    ![The Return to Initial View action settings for the interaction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_interactions_action_rtiv_panel.png)
9. From the Action dropdown, select **Clear Selections**.
    
    ![The Clear Selections action settings for the interaction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_clear_selection_configure_widget_interaction.png)
    
    1. To clear selections for all queries on the page, select **All**.
    2. To clear selections for specific queries only, select **Include**. Choose the queries to clear
    3. To exclude query selections from the clear action, select **Exclude**. Choose the queries to exclude.
10. Click **Apply**.
11. To test the interaction, preview the dashboard. Then save the dashboard.