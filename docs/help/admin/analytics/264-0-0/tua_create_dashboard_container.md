---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a56eab4d64347502e3c1c69dfaeeae93618e34f20c5b15e4bef8ac74014afd4
title: Add Efficiency to Your Dashboard with the Container Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d0336163c8f5e5469b669fb1306bfc004a390f531a3571c366458d32838d9f
description: Make widget tasks easier by adding them to a container widget. You can also configure containers with single-click actions to add interactivity to your dashboard.
products:
  - Tableau Next
release: "264"
---
# Add Efficiency to Your Dashboard with the Container Widget

Make widget tasks easier by adding them to a container widget. You can also configure containers with single-click actions to add interactivity to your dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27292e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27292e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27292e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Add a container widget ![Container widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_container.png) to the dashboard.
    1. Open a dashboard and drag the container widget to the dashboard.
    2. Use the widget anchors to resize the container to fit the expected widgets.
        
        ![Resizing container widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_container_2.png)
    3. Drag dashboard widgets into the container and place them where you want them to appear.
2. Explore a container
    1. To select a container and its contents, click once anywhere in the container.
    2. To select a widget inside of a container, double-click the widget. You can then single-click to switch between widgets in the container.
3. Add actions to containers and buttons
    
    Adding single-click actions enhances user engagement and efficiency by making the dashboard more interactive and intuitive. You can add actions to quickly access detailed pages or initiate Salesforce Flows, making it easier for users to find and act on the data they need. See [Add Single-Click Actions to Your Data](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_add_action.htm&release=264.0.0&type=5 "Create a data journey for your users by turning your static Tableau Next dashboard into an interactive experience with single-click actions that lead to detailed pages or initiate Salesforce Flows. For example, use actions to add dynamic navigation to guide sales managers from a summary dashboard to pipeline details, progressively revealing more detailed information.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note A configured action assigned to a container starts when the container is clicked, including when you click any widget inside of the container. A configured action assigned to a button starts the actions for the button and container when the button is clicked.

#### See Also

- [_Salesforce Help_: Reuse Widgets Across Dashboards and Workspaces](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_reuse.htm&language=en_US)