---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2c9a2cea65efb60723cfcd89d1f83ee191c4dcc3fbe4a5b4e46323cb7bbe0fa
title: Create Interactive Dashboards with Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_parameter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04ab2799f5864ef2a9c349918cda59c4218f26ec4bba04d3f6ae19fd64199fa2
description: Create interactive Tableau Next dashboards by using versatile parameter widget to help you model your data. Build more interactive dashboards that help you explore data and model different scenarios.
products:
  - Tableau Next
release: "264"
---
# Create Interactive Dashboards with Parameters

Create interactive Tableau Next dashboards by using versatile parameter widget to help you model your data. Build more interactive dashboards that help you explore data and model different scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34069e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34069e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34069e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Click the **Parameter** ![Parameter widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_parameter.png) widget and select an area of the dashboard.
2. Click **Add Parameter**.
3. **Select** a listed parameter from a semantic model and click **Add**.
4. Set up the parameter widget.
    1. **Show As** defaults to displaying the parameter as Input.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
        
        Note To show the parameter in its previous format, select Input (Classic).
    2. **Label** is the parameter's name on the dashboard.
    3. **Set Parameter** sets the initial value for the parameter: **Static** is a manually set value that doesn't change. **Dynamic** is a user-defined field that changes based on a dashboard query.
5. Click **Done** and save the dashboard.
6. Select the **Style** tab to access extensive formatting options, including text styles, and background and border colors and styles.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note When you revert the widget to Classic, available style options are limited to background color and border styles.

- **[Customize Dashboard Widgets by Using Parameters](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameters_list.htm&release=264.0.0&type=5)**  
    Use parameters to transform static widgets into versatile tools that adapt to various project requirements. By using parameters to drive widget behavior, you can repurpose a single visualization for different projects, regions, or time frames without rebuilding the underlying logic.

#### See Also

- [_Salesforce Help_: Reuse Widgets Across Dashboards and Workspaces](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_reuse.htm&language=en_US)