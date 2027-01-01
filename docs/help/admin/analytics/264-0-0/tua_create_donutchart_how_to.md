---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 242e07dc020a3eed58c618dfb646be66ae68cbfdc8ae2baafda7602740dbc57d
title: Show Part-to-Whole Relationships with Donut Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_donutchart_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_donutchart_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 521de46328a1a9f4f045fd2d2c44a0a9d6132e9ffe4bc0a5e49c90616782b64a
description: Use donut charts in Tableau Next to compare how categories contribute to an overall total. Include additional dimensions to analyze contributions at a finer level of detail while preserving the main categories. Optionally show a KPI in the center of the chart to highlight the total value. You can also add the visualization to a dashboard to provide business context alongside other key metrics. For example, create a donut chart to compare sales by product category and highlight total sales with a KPI in the center.
products:
  - Tableau Next
release: "264"
---
# Show Part-to-Whole Relationships with Donut Charts

Use donut charts in Tableau Next to compare how categories contribute to an overall total. Include additional dimensions to analyze contributions at a finer level of detail while preserving the main categories. Optionally show a KPI in the center of the chart to highlight the total value. You can also add the visualization to a dashboard to provide business context alongside other key metrics. For example, create a donut chart to compare sales by product category and highlight total sales with a KPI in the center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32248e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32248e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32248e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![Donut chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_donut_thumbnail.png) thumbnail. The layout changes to Donut, and the pane shows the required fields and supported field encodings for the chart type.
2. From the Data pane in your visualization, drag the dimension field you want to analyze onto **Slices**. For the chart in the example, select **Product Category**.
3. Drag a continuous measure field, such as **Sum of Sales**, onto **Slices**.
4. Optionally, drag **Sum of Sales** onto **KPI** to highlight the total sales value in the center of the chart.
5. You can further customize the visualization with color, labels, or tooltips to make the chart easier to interpret.
6. Save your visualization. You can also add it to a dashboard to compare it alongside other visualizations and business metrics.

![Donut chart that shows how each product category contributes to total sales.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_donut.png)