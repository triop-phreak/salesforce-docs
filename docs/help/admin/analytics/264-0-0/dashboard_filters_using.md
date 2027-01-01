---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4545d1e4a47c4fd585b1182b3578093355b5e44ed7ee3a57ba07b4b3f976d4a8
title: Apply a Dashboard Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboard_filters_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83b1241883cc023edf7fe8fc1eaddcb9284dff23ef17e4be9859cacc6bf2085b
description: Filter a dashboard to analyze the information interactively. After you filter a dashboard, the filtered view is preserved so that the next time you see the dashboard, data is filtered in the same view.
products:
  - Cross Cloud
release: "264"
---
# Apply a Dashboard Filter

Filter a dashboard to analyze the information interactively. After you filter a dashboard, the filtered view is preserved so that the next time you see the dashboard, data is filtered in the same view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d41485e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41485e84 ">To view, refresh, and apply filters to dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41485e84 ">Run Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41485e84 ">To view, refresh, and apply filters to dashboards in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41485e84 ">Run Reports AND View Dashboards in Public Folders</td>

          </tr>
        </tbody>
      </table>

In Salesforce Classic, widgets are called components.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note All widgets on the dashboard aren’t necessarily filtered on the same field. The person who creates or edits the dashboard specifies which field to use.

1. Open a dashboard.
2. Select a dashboard filter from the dropdown list in Lightning Experience.
    
    Each filter has one or more options that you can choose to narrow your selection.
    
    ![Selecting a dashboard filter in Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dashboards_select_filter_lex.png)
    
    ![Selecting a dashboard filter from the Filter By dropdown list in Salesforce Classic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_select_filter.png)
3. To see data unfiltered, from the filter dropdown, select **Clear Filter** or **All**.