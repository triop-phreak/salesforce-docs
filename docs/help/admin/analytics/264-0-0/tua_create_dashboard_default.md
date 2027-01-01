---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 158f6168682150cae421a19940e148bba38face1d3e3255b10f2f33879b606e4
title: Customize Dashboards with Dynamic Default Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf9f2c8512e579541398207f7441059c2297cb8ee87783386e6dc6bbf6beb61
description: Use dynamic filters and calculated fields to ensure dashboards show the most relevant information the moment a user opens a dashboard.
products:
  - Tableau Next
release: "264"
---
# Customize Dashboards with Dynamic Default Values

Use dynamic filters and calculated fields to ensure dashboards show the most relevant information the moment a user opens a dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34714e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34714e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34714e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Define Filter Selections for Widgets](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_filter_selections.htm&language=en_US)

## To Set a Static Default Value:

1. Add or edit a dashboard filter.
2. Click **Select Values** on the Widget tab.
    
    ![Toggle widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_default.png)
3. Select your preferred starting values from the menu.
4. Click **Done**.

## To Set a Dynamic Default Value:

1. Add or edit a dashboard filter.
2. Click **Select Values**.
3. Select **Dynamic (Calculated Field)**.
    
    ![Toggle widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_default_2.png)
4. Click **Choose Field** and select the calculated field that contains your logic.
5. Click **Done**.