---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6cfc5bc281b538ece03a3840daaaef74203fa43fdbe5db80653b02971541628
title: Build and Use Interactions to Navigate Through Product Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widget_select_and_navigate_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_select_and_navigate_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c96e8eec8c492aaf93fae55881b8b5d20c4f4db3610c07b62648acdcf67349
description: You can add interactions to widgets to guide users through multiple levels of data. For example, start at a large scale, such as a country, and navigate a user through more granular areas, such as a business segment or account owner. You can also use this pattern to create longer, deeper flows, such as configuring a dimension to navigate by, or set a new product’s dashboard to open when you select a product. This example explains how to create a flow that shows the revenue for account owners who work in a specific part of a business, in the United States.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Build and Use Interactions to Navigate Through Product Data

You can add interactions to widgets to guide users through multiple levels of data. For example, start at a large scale, such as a country, and navigate a user through more granular areas, such as a business segment or account owner. You can also use this pattern to create longer, deeper flows, such as configuring a dimension to navigate by, or set a new product’s dashboard to open when you select a product. This example explains how to create a flow that shows the revenue for account owners who work in a specific part of a business, in the United States.

## Create an Interaction and Navigate to the Details Page

To add an interaction that moves from a selection on the map to the Details page in the Dashboard Editor, select the map widget. In the Widget Properties panel on the right, click **Interaction**.

![The Interaction section of the Widget Properties panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_build_select_navigate_interaction.png)

Click **Add Action**, and create an interaction that navigates from the map to the Details page in the layout. To let users go back to the default map setting when they deselect a component, select **Go back on deselect**.

![Click Add Action to create an interaction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_build_select_navigate_add_action.png)

To try out the interaction, click **Apply** and then click **Preview**. On the map of the world that appears, select the United States.

![A world map on the Analytics data home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_select_navigate_usecase_map.png)

This select interaction navigates the user to the Details page. On the Details page, the user sees filtered value charts, segment and account owner data, and a product dashboard.

![The Details page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_select_navigate_details_page.png)

To provide easy navigation of granular data, you can add interactions to some of the widgets.

## Navigate to the Product Dashboard Data

Add another interaction to navigate to the product dashboard data. In the Dashboard editor, move to the Details dashboard page, and click a repeater widget, such as **Fleet**. On the Interactions tab, click **Add Action**, and create an interaction that navigates to the component page in the layout where the product dashboard data is stored.

![The Edit Action column in the Details dashboard page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_build_select_navigate_edit_action.png)

To view this interaction, click **Preview**, navigate to the Details page, and click **Fleet** (1). This select interaction changes to the Product Details dashboard page (2). The dashboard now shows a list of car types and the revenue for each.

![The Product Details page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_select_navigate_product_details.png)

Now add the same interaction to each repeater widget.

## Navigate to a Component Page

To navigate even deeper into the component pages, you can add an interaction that shows the account owner’s details. Create an interaction on the chart widget that navigates to the component page Details 2 in the layout.

To view this interaction, click **Preview**, navigate to the component page, and click **Count** for a name in the table (1). The click interaction navigates to the Account Owner Details dashboard page (2).

![The Account Owner details page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_select_navigate_account_details.png)

## The Clear Selection Interaction

If you want to clear queries at any level, you can add a Clear Selection interaction to a text box. In this journey, add a text box called Clear Leaderboard Selection. From the Action dropdown, select **Clear Selections**.

![The Clear Selections action window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dasboard_widget_build_clear_selection_interaction.png)

This example clears two queries: Leaderboard\_2 and Leaderboard\_1.

Now, when your user wants to clear the account owner selection and pick another one, they can click **Clear Leaderboard Selection** and make another selection.

![A table with names of employees that has the Clear leaderboard Selection button underneath](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_clear_selection_use_case.png)