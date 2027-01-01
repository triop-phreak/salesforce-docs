---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbf8768a9abd1d4171b54d35592d47400bd7908547105f2c25ef33049a18da17
title: Identify Hotspots Across Cyclical Time Periods with Radial Heatmaps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_radial_heatmap_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_heatmap_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ffa505b3602b7f762ba79dd79f2dd1243673650bc81078fd639874ab0993dad
description: Surface trends, gaps, and intensity across equal, cyclical time periods with a Tableau Next radial heatmap. Use color to reveal variations in a measure across categories while preserving the cyclical sequence. For example, visualize weekly case volume by support channel to identify seasonal peaks, quieter periods, and recurring patterns throughout the year.
products:
  - Tableau Next
release: "264"
---
# Identify Hotspots Across Cyclical Time Periods with Radial Heatmaps

Surface trends, gaps, and intensity across equal, cyclical time periods with a Tableau Next radial heatmap. Use color to reveal variations in a measure across categories while preserving the cyclical sequence. For example, visualize weekly case volume by support channel to identify seasonal peaks, quieter periods, and recurring patterns throughout the year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28853e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28853e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28853e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![Radial heatmap thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_radial_heatmap_thumbnail.png) thumbnail. The layout changes to Radial heatmap, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane in your visualization, drag the dimension field you want to analyze onto **Rings**. For the chart in the example, select **Support Channel**.
3. Drag the time field that represents the analysis period, such as **Start Date** onto **Slices**. For the chart in this example, set the date part to **Week**.
4. Drag a continuous measure field, such as **Sum of Case Volume** onto **Color**.
5. Save your visualization.

![Nightingale rose chart comparing monthly sales by region.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_radialheatmap.png)