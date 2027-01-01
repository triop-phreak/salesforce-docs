---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ac55bcd85724298dbeb6f41197a8825b8610dabbcad06eb0385e9e0d919a7af
title: Navigate Levels of Detail Efficiently with Dimension Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dimensionhierarchies_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dimensionhierarchies_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5cf8708bb8eede114f47a079414faa6b6d0e3b086303419e7a0ef0278566b48
description: Define dimension hierarchies in Tableau Next to move between high-level summaries and detailed breakdowns in your analysis. Create hierarchies using related dimensions or date fields, and use them in visualizations or tables to roll up or drill down data.
products:
  - Tableau Next
release: "264"
---
# Navigate Levels of Detail Efficiently with Dimension Hierarchies

Define dimension hierarchies in Tableau Next to move between high-level summaries and detailed breakdowns in your analysis. Create hierarchies using related dimensions or date fields, and use them in visualizations or tables to roll up or drill down data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52269e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52269e56 ">To define and use dimension hierarchies in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52269e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For example, create a hierarchy for geographic levels in a semantic model with sales data, then analyze total sales by country and drill into region and state to identify which locations are driving growth or contributing to declines. To create the dimension hierarchy and use it in a visualization or table, follow these steps.

1. Create a dimension hierarchy in the semantic model.
    1. From the data model’s **New** dropdown, select **Dimension Hierarchy**.
    2. Enter the dimension hierarchy’s name and optionally, a description.
    3. Use the search bar to locate fields to include in the hierarcy and click to add them.
    4. Click **Save**.
        
        ![Add dimension hierarchy in a Tableau Next semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_dimension_hierarchy.png)
        
        The dimension hierarchy now appears in the Data pane.
2. Review data using the dimension hierarchy in a data view.
    1. Drag the dimension hierarchy field onto **Rows** or **Columns** in a visualization. Or, drag it onto **Columns**in a table.
    2. To expand the hierarchy, click a field’s ![Tableau Next field’s plus sign on a shelf](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_field_plus.png) icon. Alternatively, select **Expand Hierarchy** from the field’s context menu. To remove a hierarchy level, click a field’s ![Tableau Next field’s minus sign on a shelf](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_field_minus.png) icon.
    3. To define a filter based on a dimension hierarchy field, click **Edit Filter…** from the field’s dropdown menu and click **Save** when done.
    4. To apply your changes to the data view, click **Save**.

![Tableau Next viz with dimension hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_chart_dimension_hierarchy.png)