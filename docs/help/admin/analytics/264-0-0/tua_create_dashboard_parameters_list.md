---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f178eea4da864ad06e3d3ace7dd832e7e395c01b92718b140d96d7d342711e8
title: Customize Dashboard Widgets by Using Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_parameters_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameters_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13bdaccd5637d046df31105a0e0e12a576b4f41099f18da76ea1e4591292b60a
description: Use parameters to transform static widgets into versatile tools that adapt to various project requirements. By using parameters to drive widget behavior, you can repurpose a single visualization for different projects, regions, or time frames without rebuilding the underlying logic.
products:
  - Tableau Next
release: "264"
---
# Customize Dashboard Widgets by Using Parameters

Use parameters to transform static widgets into versatile tools that adapt to various project requirements. By using parameters to drive widget behavior, you can repurpose a single visualization for different projects, regions, or time frames without rebuilding the underlying logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25872e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25872e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25872e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Parameters are created and stored in the semantic model. Make sure that you have the required user permissions outlined in the table.

1. Open the semantic model in your workspace.
2. Click **New** then select Parameter.
3. Enter a value for Parameter Name. API Name is automatically generated, but you can define your own.
4. Select a data type. The data type and parameter type depends on how you show a parameter on your dashboard. Review the table to ensure your parameter functions correctly.
    
    | Parameter Display | Data Type | Parameter Type |
    | --- | --- | --- |
    | List | Text, Number, Date, Boolean | List |
    | Toggle | Text, Number, Date | List |
    | Input | Text | Single Value |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Input is the default parameter display in the Show As widget property when a parameter is set for manual entry.
5. Select the parameter type.
6. Type in a default value.
7. Select the default display name if using a list widget.
8. Click **Save**.

- **[List Parameter Example](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameters_list_example.htm&release=264.0.0&type=5)**  
    You’ve been asked to create sales visualizations with several groupings, such as Region and Segment. You're going to reuse the existing visualization that you can update as grouping requirements change.
- **[Model Hypothetical Scenarios by Using Parameter Inputs](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameters_input_example.htm&release=264.0.0&type=5)**  
    Enter text, numbers, or dates into parameter widgets for lookup and modeling hypothetical scenarios. Dashboard calculations update instantly by using your custom values rather than just existing data.
- **[Navigate Dashboards with Parameter Actions](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_parameters_action_example.htm&release=264.0.0&type=5)**  
    Parameter actions enable you to map visualization fields to parameters, transforming static charts into interactive navigation tools. This setup enables users to trigger dashboard updates by clicking data points, streamlining data exploration within a single interface.