---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9184208887d90acef34f2f4d2f0b7df2a4376397913445a1a1f0d37a9634751
title: Add a Navigation Action to a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_navigate_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_navigate_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60337b4baed752c89be797878e0abb4ac642417b3e46eb6db12fb540b9e84e9d
description: Add a Navigate To action to a widget to guide your users to relevant URLs or other Tableau Next dashboards and dashboard pages with detailed information on the selected data.
products:
  - Tableau Next
release: "264"
---
# Add a Navigation Action to a Dashboard

Add a Navigate To action to a widget to guide your users to relevant URLs or other Tableau Next dashboards and dashboard pages with detailed information on the selected data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60922e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60922e56 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60922e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

![The Navigate to action type with a URL destination.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_action_navigation.png)

1. Select **Navigate To** as the action type.
2. Select the destination, a URL, a dashboard, or a dashboard page.
3. For the destination type, enter a URL string or select an existing dashboard or dashboard page.

#### See Also

- [Add Single-Click Actions to Your Data](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_add_action.htm&release=264.0.0&type=5 "Create a data journey for your users by turning your static Tableau Next dashboard into an interactive experience with single-click actions that lead to detailed pages or initiate Salesforce Flows. For example, use actions to add dynamic navigation to guide sales managers from a summary dashboard to pipeline details, progressively revealing more detailed information.")
- [Add a Salesforce Flow Action to a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_flow_action.htm&release=264.0.0&type=5 "Add a Salesforce Flow action to a widget to execute flows using the Tableau Next dashboard context. Flows empower your users to seamlessly create follow-up tasks, dispatch reminder emails, or refresh records directly from their dashboard insights. For example, add a flow action that lets sales reps create a follow-up task directly from a dashboard widget showing at-risk opportunities.")