---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2606675a431df34ff738fcafd1cb8e8b87d2d6b13d230f4a6d38f9435c31bc84
title: Consolidate Multi-Metric Overviews on Tableau Next Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cfa5ce1d3a3444c5b6e04e1bb522d6c287825c0bdef808eeb6221a0fa8186af
description: The Summary widget enables you to merge Tableau Next metrics into a cohesive narrative on your dashboard. Instead of scanning individual metrics, the summary widget helps you pinpoint essential performance drivers quickly.
products:
  - Tableau Next
release: "264"
---
# Consolidate Multi-Metric Overviews on Tableau Next Dashboards

The Summary widget enables you to merge Tableau Next metrics into a cohesive narrative on your dashboard. Instead of scanning individual metrics, the summary widget helps you pinpoint essential performance drivers quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45966e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45966e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45966e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Add the Summary widget ![Summary widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_summary.png) to your dashboard.
2. Open the Widget panel and click **Choose Metrics**.
3. Select a data model, then select a minimum of two metrics to include in the summary.
    
    ![Summary widget properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_summary_2.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note The summary describes metrics only. It doesn't include data from visualizations or other widgets on the dashboard.
4. Add a heading in the Insights Title section.
5. Refine the data shown by applying constraints through the Date Field and Time Range options.
6. Resize the widget as needed to make sure that all summary contents are in full view.