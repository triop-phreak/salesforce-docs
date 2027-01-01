---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93c6a23a4792ca35d45a785039ffe9b471e2cfaaa6c7994d0d9a97c7e2455bd2
title: Analyze Seasonal Patterns with Nightingale Rose Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_nightingale_rose_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_nightingale_rose_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e3aec9a4bc9659494e506c0d864848932965c35a012839adf022076ec7194d
description: Compare values across equal, cyclical time periods to highlight differences in magnitude with a Tableau Next Nightingale rose chart. Include additional dimensions to compare patterns across groups while preserving the cyclical sequence. For example, visualize monthly sales by region to identify seasonal peaks and compare sales patterns across regions throughout the year.
products:
  - Tableau Next
release: "264"
---
# Analyze Seasonal Patterns with Nightingale Rose Charts

Compare values across equal, cyclical time periods to highlight differences in magnitude with a Tableau Next Nightingale rose chart. Include additional dimensions to compare patterns across groups while preserving the cyclical sequence. For example, visualize monthly sales by region to identify seasonal peaks and compare sales patterns across regions throughout the year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31982e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31982e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31982e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![Nightingale Rose chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_nightingale_rose_thumbnail.png) thumbnail. The layout changes to Nightingale Rose, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane in your visualization, drag the dimension field you want to analyze onto **Slices**. For the chart in the example, select **Order Date** and set the date part to **Month**.
3. Drag a continuous measure field, such as **Sum of Sales**, onto **Rings**.
4. To compare patterns across groups, such as regions, drag **Region** onto **Color**.
5. You can further customize the visualization with labels or tooltips to make the chart easier to interpret.
6. Save your visualization.
7. Optionally, drag a measure onto KPI to highlight its value in the center of the chart.

![Nightingale rose chart comparing monthly sales by region.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_nightingale_rose.png)