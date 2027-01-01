---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e34de5b1fbb73ae328cdef2d9db32994716353f229e9c74f03d38c91910ffebf
title: Control Update Behavior for Tableau Next Dashboard Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_filter_selections.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_filter_selections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e52dc7d1ecccf09c76ab84ab38fb2530462f66bb5c3de754652e5f4006ed184
description: Configure Tableau Next dashboard widgets to automatically receive or ignore specific filter or parameter selections.
products:
  - Tableau Next
release: "264"
---
# Control Update Behavior for Tableau Next Dashboard Widgets

Configure Tableau Next dashboard widgets to automatically receive or ignore specific filter or parameter selections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27440e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27440e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27440e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

Dashboard widgets automatically receive filter and parameter selections that you make. However, you can specify the behaviors a widget can receive or ignore. For example, you can set a Year-Over-Year metric to None so it always stays consistent.

1. Select the Widget tab for the widget you want to update.
2. Control filter interactivity
    1. To manage filters, go to the Filters category to find Receive Dashboard Filters.
        
        ![Receive dashboard filters menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_list.png)
    2. To manage parameters, go to the Parameters category to find Receive Dashboard Parameters.
3. Select a setting.
    
    1. Click **All** (default) to automatically apply all dashboard inputs.
    2. Click **Include** to apply selected dashboard inputs. Click **Add** then select the filters or parameters the widget can receive.
    3. Click **Exclude** to exclude selected dashboard inputs. Click **Add** then select the filters or parameters the widget will ignore.
    
    1. Click **None** to ignore all dashboard inputs.

- **[Customize Dashboards with Dynamic Default Values](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_default.htm&release=264.0.0&type=5)**  
    Use dynamic filters and calculated fields to ensure dashboards show the most relevant information the moment a user opens a dashboard.