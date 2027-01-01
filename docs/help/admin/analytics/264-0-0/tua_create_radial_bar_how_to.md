---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 454432de91ba6cf065887cc9112ed0f5ed5762fa437b229bd1041fc3bf99442d
title: Compare Progress Toward Goals with Radial Bar Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_radial_bar_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_bar_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daca0f8150a3ce28358146afaca0cb4b67889e13213528960c63f9eb7a718f3e
description: Visualize how close each entity is to reaching its goal in a compact circular layout with a Tableau Next radial bar chart. The chart's common scale makes it easy to compare relative performance and quickly identify leaders and areas that need attention. For example, review quota attainment by sales representatives to identify the top performers against their annual sales goals.
products:
  - Tableau Next
release: "264"
---
# Compare Progress Toward Goals with Radial Bar Charts

Visualize how close each entity is to reaching its goal in a compact circular layout with a Tableau Next radial bar chart. The chart's common scale makes it easy to compare relative performance and quickly identify leaders and areas that need attention. For example, review quota attainment by sales representatives to identify the top performers against their annual sales goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50597e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50597e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50597e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![radial bar chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_radial_bar_thumbnail.png) thumbnail. The layout changes to radial bar, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane in your visualization, drag the continuous measure field you want to analyze onto **Slices**. For the chart in the example, select **Quota Attainment (%)**.
3. Drag a dimension field that defines each bar, such as **Opportunity Owner**, onto **Rings**.
4. Optionally, to focus on the top performers:
    
    1. Drag **Opportunity Owner** to **Filters**.
    2. Set the Top/Bottom filter to **Top 10**
    3. Set the ranking field to **Quota Attainment (%)**
    4. Click **Apply**.
    
    ![Top/Bottom filter configured to rank sales representatives by quota attainment (%) in a radial bar chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_radial_bar_filter.png)
5. Optionally, drag a measure onto KPI to highlight its value in the center of the chart.
6. You can further customize the visualization with colors, labels, or tooltips to make the chart easier to interpret.
7. Save your visualization.

![Radial bar chart showing the top 10 sales representatives by quota attainment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_radialbar.png)