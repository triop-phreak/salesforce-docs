---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 346de290b77c31d7e136ce2085d637d576d002fb241d13a1b7b2bc7523bd1dfe
title: Interact with Dashboard Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80306f17c0c8bec2d8f4c8129248c23bd9e91a340fae3a8c891ee745dbb635cc
description: In Tableau Next, dimensions are categorical or qualitative fields, such as names, dates, or geographical data. When you have a dashboard made of metrics and visualizations (vizzes), you can select one or more marks to filter the dashboard to show only the selected data. And when you select marks to filter data on the dashboard, the metrics and vizzes update to reflect the filtered data. For example, if your dashboard has multiple vizzes that show sales by category and region, you can click region to filter the dashboard to show data for only that region. Or you can select multiple categories and a region to filter the dashboard by using different dimensions at the same time.
products:
  - Tableau Next
release: "264"
---
# Interact with Dashboard Filters

In Tableau Next, dimensions are categorical or qualitative fields, such as names, dates, or geographical data. When you have a dashboard made of metrics and visualizations (vizzes), you can select one or more marks to filter the dashboard to show only the selected data. And when you select marks to filter data on the dashboard, the metrics and vizzes update to reflect the filtered data. For example, if your dashboard has multiple vizzes that show sales by category and region, you can click region to filter the dashboard to show data for only that region. Or you can select multiple categories and a region to filter the dashboard by using different dimensions at the same time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26665e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26665e56 ">To share metrics, dashboards, and vizzes in Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26665e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Tableau Next app, open a dashboard.
2. Click to select a mark, such as text in a table or a bar on a chart. To select multiple marks, click and drag your cursor across the marks. Or press and hold the Ctrl key (Windows) or Command key (Mac), and then click multiple marks to select them.
3. Select one of the highlighted marks again to clear the filters.

If a metric’s definition doesn’t contain the additional dimension that you’re using as a filter, then the metric is updated and there is a tooltip on the metric’s detail page so that users know that the filter is applied. In addition, date-part filters and expression-based filters that are created in visualizations aren’t applied as filters to metrics in the dashboard. However, calculated fields that use expressions that are part of the definition in the semantic model are applied to metrics in the dashboard. Finally, when you open a metric that has dashboard filters or context filters applied, the dashboard filters are carried through to the metric detail page.