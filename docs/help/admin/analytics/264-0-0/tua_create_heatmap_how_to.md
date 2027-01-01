---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b42152ffa1cc9cdc24f1ff9cab1ac8d06e8089e8b0419768a3188b9a962d4e5
title: Visualize Data Intensity and Patterns in Heat Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_heatmap_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_heatmap_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8fe32efc8b004689589a4e5e8590beff85396085ce68d773f824c2bf153758d
description: In Tableau Next, use heat maps to compare measure values across related categories and quickly locate where your data shows high or low concentrations. With color coding applied to a heat map, identify key data correlations, such as the impact of web traffic on sales. Or highlight outliers, like a low-engagement period on a top-selling product, so that you can address anomalies quickly. For example, compare product subcategories across each region in a heat map to see which subcategories drive the most profit in each region.
products:
  - Tableau Next
release: "264"
---
# Visualize Data Intensity and Patterns in Heat Maps

In Tableau Next, use heat maps to compare measure values across related categories and quickly locate where your data shows high or low concentrations. With color coding applied to a heat map, identify key data correlations, such as the impact of web traffic on sales. Or highlight outliers, like a low-engagement period on a top-selling product, so that you can address anomalies quickly. For example, compare product subcategories across each region in a heat map to see which subcategories drive the most profit in each region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7722e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7722e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7722e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![Heatmap chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_heatmap_icon.png) thumbnail.
    
    The Show Me pane shows you the minimum required fields for the chart type: one dimension each on Rows and Columns and one measure on the Color encoding.
2. Double-click or drag a dimension, such as **Region**, onto **Columns**.
3. To view the correlation between subcategories and region, double-click or drag **Sub-Category** onto **Rows**.
4. To visualize data intensity and patterns easily using color, double-click or drag **Profit** onto **Color**.
5. Apply your changes.

![A heat map that shows how prodfit for each product subcategory relates to region.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_heat_map.png)