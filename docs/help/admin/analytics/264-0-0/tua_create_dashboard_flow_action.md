---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe708e3353a6ebbab53bf683290b4dc118e0566b9638af1209e7dce5ee061b99
title: Add a Salesforce Flow Action to a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_flow_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_flow_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c69e0fa2c8b01ced53e915125da587eb6abf43637e183c7d123bdfe7f42189c5
description: Add a Salesforce Flow action to a widget to execute flows using the Tableau Next dashboard context. Flows empower your users to seamlessly create follow-up tasks, dispatch reminder emails, or refresh records directly from their dashboard insights. For example, add a flow action that lets sales reps create a follow-up task directly from a dashboard widget showing at-risk opportunities.
products:
  - Tableau Next
release: "264"
---
# Add a Salesforce Flow Action to a Dashboard

Add a Salesforce Flow action to a widget to execute flows using the Tableau Next dashboard context. Flows empower your users to seamlessly create follow-up tasks, dispatch reminder emails, or refresh records directly from their dashboard insights. For example, add a flow action that lets sales reps create a follow-up task directly from a dashboard widget showing at-risk opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51946e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51946e56 ">To edit Tableau Next dashboards and run and manage flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51946e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Only standard screen and autolaunched flows are supported. For more information, see [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US).

![The Salesforce Flow action with a selected flow and inputs for mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_action_flow.png)

1. Select **Salesforce Flow** as the action type.
2. Select a flow.
    
    If no flows are listed, verify that the flow you want is active and a supported flow type.
3. To view the flow, click **Open in Flow Editor**.
4. Map the required flow inputs to values in the dashboard. For each flow input, click **Add Mapping**.
    
    Each input mapping describes the input type. Select whether to pass the input as a static string or a dynamic data field.
    
    1. Select **Static String** to pass a static string value as the input. Enter a custom input string in the text box.
    2. Select **Dynamic Widget Field** to pass a dynamic value as input. Select a widget on the dashboard, a field from the widget, and the interaction type.
        
        For interaction type, a selection interaction passes an input value based on a user selection in the widget. A result interaction passes an input value based on the results of a query.
    3. Click **Done**.

Test your flow action to ensure the input values are passed in as expected. When a flow action is triggered, a confirmation message displays the input values and allows user confirmation before starting the flow.

After a flow starts, a confirmation or error message displays to let the user know the status of the flow.

#### See Also

- [Add Single-Click Actions to Your Data](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_add_action.htm&release=264.0.0&type=5 "Create a data journey for your users by turning your static Tableau Next dashboard into an interactive experience with single-click actions that lead to detailed pages or initiate Salesforce Flows. For example, use actions to add dynamic navigation to guide sales managers from a summary dashboard to pipeline details, progressively revealing more detailed information.")
- [Add a Navigation Action to a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_navigate_action.htm&release=264.0.0&type=5 "Add a Navigate To action to a widget to guide your users to relevant URLs or other Tableau Next dashboards and dashboard pages with detailed information on the selected data.")