---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1ab3de1a52521d9eb5b5e1f24df5fdc2a44bf0bfaef3b3aa3ab23b772376639
title: Add Single-Click Actions to Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_add_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_add_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2db62d89c36e349176e6baaf8efe1ecd37fadcba4690ab44361b47642f2728c
description: Create a data journey for your users by turning your static Tableau Next dashboard into an interactive experience with single-click actions that lead to detailed pages or initiate Salesforce Flows. For example, use actions to add dynamic navigation to guide sales managers from a summary dashboard to pipeline details, progressively revealing more detailed information.
products:
  - Tableau Next
release: "264"
---
# Add Single-Click Actions to Your Data

Create a data journey for your users by turning your static Tableau Next dashboard into an interactive experience with single-click actions that lead to detailed pages or initiate Salesforce Flows. For example, use actions to add dynamic navigation to guide sales managers from a summary dashboard to pipeline details, progressively revealing more detailed information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57228e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57228e56 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57228e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

Use a button or container widget to initiate a Salesforce action or link to other elements such as another dashboard or URL.

1. On the widget properties panel, go to the **Actions** tab.
    
    ![The Actions tab for single-click widget actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_action.png)
2. In the action panel, click **Add Action**.
3. Select the action type and configure the action.
    
    Action types include [Navigate To](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_navigate_action.htm&release=264.0.0&type=5 "Add a Navigate To action to a widget to guide your users to relevant URLs or other Tableau Next dashboards and dashboard pages with detailed information on the selected data.") and [Salesforce Flow](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_flow_action.htm&release=264.0.0&type=5 "Add a Salesforce Flow action to a widget to execute flows using the Tableau Next dashboard context. Flows empower your users to seamlessly create follow-up tasks, dispatch reminder emails, or refresh records directly from their dashboard insights. For example, add a flow action that lets sales reps create a follow-up task directly from a dashboard widget showing at-risk opportunities.").
4. Click **Done**
5. Add more actions or remove actions as needed.
    
    Only 1 Salesforce flow action can be added per widget, but a widget can have multiple navigation actions.
6. Save your dashboard.

When adding actions to your dashboard, remember that not all users have the same access levels. Make sure users have permissions to view other dashboards, URL destinations, and to execute Salesforce flows.

- **[Add a Navigation Action to a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_navigate_action.htm&release=264.0.0&type=5)**  
    Add a Navigate To action to a widget to guide your users to relevant URLs or other Tableau Next dashboards and dashboard pages with detailed information on the selected data.
- **[Add a Salesforce Flow Action to a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_flow_action.htm&release=264.0.0&type=5)**  
    Add a Salesforce Flow action to a widget to execute flows using the Tableau Next dashboard context. Flows empower your users to seamlessly create follow-up tasks, dispatch reminder emails, or refresh records directly from their dashboard insights. For example, add a flow action that lets sales reps create a follow-up task directly from a dashboard widget showing at-risk opportunities.