---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75aac5c45df4f27b0aaf2823f274573862c4ac0c78f15b13971cc99cefb4b2b2
title: Evaluate Cyclical Patterns with Spoke Bar Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_radial_spoke_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_radial_spoke_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61c7edad604f99c951877d29d7c93ca17d36126309d838a554d7e742bcc29553
description: Quickly identify recurring patterns and changes across cyclical or periodic data with a Tableau Next spoke bar chart. Bars extend outward from a central hub, with each spoke typically representing a regular interval in a recurring cycle. For example, visualize monthly order counts to identify seasonal peaks and slower periods during a fiscal year.
products:
  - Tableau Next
release: "264"
---
# Evaluate Cyclical Patterns with Spoke Bar Charts

Quickly identify recurring patterns and changes across cyclical or periodic data with a Tableau Next spoke bar chart. Bars extend outward from a central hub, with each spoke typically representing a regular interval in a recurring cycle. For example, visualize monthly order counts to identify seasonal peaks and slower periods during a fiscal year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38962e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38962e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38962e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![radial spoke chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_radial_spoke_thumbnail.png) thumbnail. The layout changes to Spoke bar chart, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane in your visualization, drag the continuous measure field you want to visualize onto **Rings**. For the chart in the example, select **Order ID**.
3. From the Order ID field’s context menu, select **Measure** | **Count**.
4. Drag a time field, such as **Order Date**, onto **Slices**, and set the date part to the desired time interval, such as **Month**.
5. To filter the visualization to a single fiscal year, drag **Order Date** to **Filters**. Set the date range to start on the first day and end on the last day of the fiscal year.
6. Optionally, to compare patterns across groups, drag **Region** onto **Color**.
7. Optionally, drag a measure onto KPI to highlight its value in the center of the chart.
8. You can further customize the visualization with labels or tooltips to make the chart easier to interpret.
9. Save your visualization.

![Radial spoke chart showing count of monthly orders by region](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_radialspoke.png)