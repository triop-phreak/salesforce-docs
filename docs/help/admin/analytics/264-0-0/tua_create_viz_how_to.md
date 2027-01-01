---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbdcbcc3d8e115d74c44fa6429f6769f42896db88041d1c648bf7c9149b08250
title: Create a Visualization with Semantic Model Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_viz_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88794f02940b001b863ace8b7bbd86b2c9c2ab5e9f1d3a2e6c4d0b4148c9d9b8
description: Build a Tableau Next visualization on your semantic model data to discover valuable insights about your business. For example, create a visualization that shows sales patterns by product category and sub-category.
products:
  - Tableau Next
release: "264"
---
# Create a Visualization with Semantic Model Data

Build a Tableau Next visualization on your semantic model data to discover valuable insights about your business. For example, create a visualization that shows sales patterns by product category and sub-category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59683e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59683e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59683e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. In your workspace, from the Add dropdown, select **New Visualization**.
    
    - Alternatively, open a semantic model and click
        
        **Create Visualization**.
    - Alternatively, from Home, click **Add** and select **Visualization**. Choose whether to add the visualization to an existing or new workspace. Select **From Semantic Model** to create a visualization.
    
    ![Create a visualization with Tableau Next Visualization Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_addviz.png)
2. For the data source, select the semantic model to use for the visualization.
3. Drag and drop the fields you want in the visualization onto **Columns** or **Rows** . For the visualization in this example, drop **Sales** on Columns and **Category** on Rows.
4. In the Marks section, select the chart type for your visualization.
5. Optionally, add filters to focus the visualization on the data you want to analyze.
6. To add more details to the visualization, drag fields to **Color** , **Label**, or **Tooltip**.
7. Optionally, add a forecast or reference line to further analyze your data.
    
    ![Bar chart that shows sales patterns by product category and sub-category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_barview.png)

- **[Replace a Semantic Model with an Extended Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.tua_replace_sdm_extension_how_to.htm&release=264.0.0&type=5)**  
    When you extend a semantic model with additional calculations, data objects, or modified relationships, you can update an existing visualization with the latest data from the extended version.Tableau Next automatically maps matching fields based on API name, object name, and data type.