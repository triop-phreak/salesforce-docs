---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 459435f252c1aca0f8cd634f03107025541662031c5456d3e478a72803359475
title: Sort Data in Dashboard Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_two_level_sorting.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_two_level_sorting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09eac5ee5dcb1d385e0e63fcf818a0d2375d9837d7d8fbe20dc54f63a6fb6ea2
description: Sort dashboard widgets by groups and measures. Sort ascending or descending. Dashboard widgets support two-level sorting. So you can sort by Stage and then by Sum of Amount, or by Average Age and then Record Count.
products:
  - Cross Cloud
release: "264"
---
# Sort Data in Dashboard Widgets

Sort dashboard widgets by groups and measures. Sort ascending or descending. Dashboard widgets support two-level sorting. So you can sort by Stage and then by Sum of Amount, or by Average Age and then Record Count.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10200e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">To edit and delete dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">To edit and delete dashboards that you created in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">Edit My Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">To edit and delete dashboards that you didn’t create in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10200e79 ">Manage Dynamic Dashboards</td>

          </tr>
        </tbody>
      </table>

![Edit Component window showing two numbered controls for sorting data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dashboards_sorting.png)

To sort data in a dashboard widget, edit the dashboard widget.

1. To set the first-level sorting behavior, choose an eligible group or measure from the **Sort By** dropdown (1).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note If you don't see the group or measure that you want to sort by, make sure that it’s in the widget.
2. To change sort direction (2) between ascending (**![Ascending arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png)**) and descending (**![Descending arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png)**), click the arrow icon.
3. If you’re working with a new widget, click **Add**. If you’re working with an existing widget, click **Update**.
4. To save the dashboard, click **Save**.

The table sorts data as you specified.

As you get ready to sort dashboard data, review these notes and limitations:

- To apply two-level sorting in a dashboard, the source report must have groupings.
- Two-level sorting isn’t available in Salesforce Classic. When you view a dashboard with two-level sorting in Salesforce Classic, components with two-level sorting sort by label ascending. Existing components keep their original sort order.
- In table widgets with no groups, you can sort by any column added to the table.
- Charts with two grouping levels always default to sorting by the sum of values, not by the labels for the secondary grouping.
- You can sort only by groups and measures that are visible in the dashboard widget. For example, say that a source report is grouped by type, stage, and lead source and measured by record count and sum of amount. If the component only shows type, stage, and record count, then you can't sort by lead source and sum of amount.
- You can't sort on a numeric field if there are more than 11,000 grouped rows in the source report.
- In a chart legend, text and fiscal date fields are sorted alphabetically. Numeric fields are sorted in ascending order. Picklist values are sorted in the order defined for the picklist. If multiple currencies are enabled, currency fields aren’t sorted.
- These widgets don't support dashboard sorting:
    - Metric
    - Gauge
- Two-level sorting is available only for dashboard widgets that can show two groups or measures:
    - Bar charts
    - Line charts
    - Scatter charts
    - Tables
- You can sort by summary formulas, but keep these considerations in mind.
    - If a summary formula is evaluated on a specified group in the source report, the order of the groupings in the dashboard widget must match the order of groups in the source report. Otherwise, the summary formula isn't sortable.
        
        For example, say that there are two summary formulas in a dashboard widget’s source report. One is applied to Stage and one is applied to Type. The dashboard widget is grouped first by Stage and then by Type. The first level sorting can use the summary formula that applies to Stage but not the summary formula that applies to Type.
    - If a source report is grouped by rows and columns (matrix report) and it has a summary formula that applies to a specific group, then sorting behavior in the widget editor preview is incorrect. A warning in the editor appears noting that the preview is incorrect. After you save and refresh the dashboard, sorting behaves as expected.
    - If a dashboard table's source report is grouped by both rows and columns (matrix report), then only summary formulas applied at all summary levels are sortable. But, if you add a summary formula to the table, then no summary formulas are sortable and only groups appear as sort options.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note

A Word about Sorting Behavior Past and Present

For dashboard widgets created before the Summer ’19 release, there’s an extra sort option: **Report Grouping**. The primary purpose of the **Report Grouping** option is to provide forwards compatibility for existing dashboards without disrupting how each widget is sorted. Choosing to sort by **Report Grouping** ascending (**![Ascending arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_ascending.png)**) means "match the sort order of the source report". Choosing to sort by **Report Grouping** descending (**![Descending arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icons_dashboard_descending.png)**) means "invert the sort order of the source report".

**Report Grouping** isn't available for dashboard widgets created in Summer ’19 and later. If you change the sort order from **Report Grouping** to a named group or measure and save the dashboard, then the **Report Grouping** sort option disappears. If a source report has a row limit filter (only available in Salesforce Classic), then the **Report Grouping** option is always available.