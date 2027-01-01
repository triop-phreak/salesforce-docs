---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee406b0c00b115ddb1109fe58b0bb12ad5b536fe219f7b401f6a7b02a5520bed
title: Compare Contributions to a Total with Pie Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_piechart_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_piechart_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9743a339b36cbce27f06d8fdc0825e480fa979b24d1e3c7781fbe7f87b48978f
description: Compare how individual values contribute to a total in a Tableau Next pie chart. Use pie charts when you want to analyze a small number of values that together make up an aggregate. For example, visualize website visits by traffic source to understand how each source contributes to total website traffic.
products:
  - Tableau Next
release: "264"
---
# Compare Contributions to a Total with Pie Charts

Compare how individual values contribute to a total in a Tableau Next pie chart. Use pie charts when you want to analyze a small number of values that together make up an aggregate. For example, visualize website visits by traffic source to understand how each source contributes to total website traffic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44497e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44497e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44497e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![Pie chart chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_piechart_thumbnail.png) thumbnail. The layout changes to Pie chart, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane in your visualization, drag the dimension field you want to analyze and the measure field you want to visualize onto **Slices**. For the chart in the example, select **Traffic Source** and **Website Visits**.
3. Optionally, drag **Traffic Source** onto **Color** to make each source easier to distinguish.
4. You can further customize the visualization with labels, or tooltips to make the chart easier to interpret.
5. Save your visualization.

![A pie chart showing how each traffic source contributes to total visits.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_pie_chart.png)