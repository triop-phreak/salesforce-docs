---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ee558696441c1bd16f890eb282c90a21e36c61e36f3f44e880e95ad3e734351
title: Analyze Performance Across Multiple Measures with Radar Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_radar_chart_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_radar_chart_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac11db4bd4d8b60c4d883a8851ccb4c89cc55872fdec0a9edf2361823cb2b759
description: Compare entities across multiple measures with radar charts in Tableau Next. Evaluate results side by side to quickly identify strengths, weaknesses, and overall performance patterns using their distinctive shapes. For example, compare sales representatives across measures such as quota attainment, win rate, and customer satisfaction scores.
products:
  - Tableau Next
release: "264"
---
# Analyze Performance Across Multiple Measures with Radar Charts

Compare entities across multiple measures with radar charts in Tableau Next. Evaluate results side by side to quickly identify strengths, weaknesses, and overall performance patterns using their distinctive shapes. For example, compare sales representatives across measures such as quota attainment, win rate, and customer satisfaction scores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32118e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32118e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32118e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![radar chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_radar_chart_thumbnail.png) thumbnail. The layout changes to Radar, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane in your visualization, drag the measures that you want to compare to the **Measure Values** section. For the chart in this example, select fields, such as **Sales Cycle Score**, **Average Deal Size Score**, and **Win Rate Score**.
3. Drag the dimension that identifies the entities you want to compare, such as **Sales Representative**, onto **Color**.
4. Optionally, drag a measure onto **KPI** to highlight its value in the center of the chart.
5. You can further customize the visualization with labels or tooltips to make the chart easier to interpret.
6. Save your visualization.

![Radar chart showing count of monthly orders by region](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_radar_chart.png)