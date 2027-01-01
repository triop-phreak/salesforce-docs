---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94ebd9211f6d9861f972374e982ff939aba874d1b533075b830c0c5aa6c0e63b
title: Add and Configure a Visualization Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_viz.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_viz.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66568f9a702b98f9889373d340c36a011a0400331e10b11dcce5efda38b96e9a
description: Add visualizations to Tableau Next dashboards to enhance communication and collaboration by presenting data in a clear and intuitive way. Use visualizations to help you effectively act on key issues, such as drivers for sales growth.
products:
  - Tableau Next
release: "264"
---
# Add and Configure a Visualization Widget

Add visualizations to Tableau Next dashboards to enhance communication and collaboration by presenting data in a clear and intuitive way. Use visualizations to help you effectively act on key issues, such as drivers for sales growth.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40916e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40916e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40916e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Data access for dashboards in Tableau Next is subject to data governance policies that define data ownership, security, and access control. These policies ensure that data is accurate, consistent, and secure, and that users can only view and interact with the data they are authorized to see. For specific details on your access, consult with your Salesforce administrator.

1. Add a Visualization Widget to a Dashboard
    
    1. Click the Visualization ![Visualization widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_viz.png) icon and select an area of the dashboard.
    2. Click **Add Visualization**.
    3. In the Select a Visualization window, choose an available visualization from the workspace.
        
        ![Visualization properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_viz_2.png)
        
        - Data Source is the semantic model used in the visualization.
        - Fields lists the attributes.
        - Use the search bar to locate a specific visualization.
    4. Click **Select** to add the visualization to the dashboard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note The visualization widget inherits the formatting saved in the Style pane of the source visualization. To keep a consistent look across your dashboards, format the visualization in the Visualization Builder before you add it to a dashboard.
2. Add a Visualization from the Visualization Builder
    
    Refer to [Build Insightful Visualizations in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5&language=en_US) for creating and editing visualizations.
    
    1. Create or open a visualization, use the Style pane to format it, and save your changes. Click **Add to Dashboard**
        
        ![Add to Dashboard button in a Tableau Next Visualization.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_viz_4.png)
    2. Select a dashboard or use the menu and search to locate one. Click **Select**.
        
        ![Add to Dashboard button in a Tableau Next Visualization.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_viz_5.png)
    3. To add to a new dashboard, click **Create New Dashboard**.
3. Create a Visualization on the Dashboard
    
    Refer to [Build Insightful Visualizations in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5&language=en_US) to set up a new visualization.
    
    1. Click the Visualization icon in the toolbar and select an area of the dashboard.
    2. Click **Add Visualization**.
    3. Click **Create New Visualization**.
4. Edit a Visualization on the Dashboard
    
    1. Click the Visualization launch button to open the visualization.
    2. Click the Model launch button to open the visualization semantic model.
    3. Click **Replace** to switch to another visualization.
    
    ![Selecting the launch button to edit visualization settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_viz_3.png)
5. Format a Visualization Widget on a Dashboard
    
    1. In the dashboard, select the visualization widget.
    2. Click the Style tab.
    3. Adjust the formatting options, such as background color, fonts, and layout text styles.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Formatting changes you make in the dashboard apply only to this visualization widget. They don't change or overwrite the source visualization, which other dashboards and teams can use.

#### See Also

- [_Salesforce Help_: Reuse Widgets Across Dashboards and Workspaces](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_reuse.htm&language=en_US)