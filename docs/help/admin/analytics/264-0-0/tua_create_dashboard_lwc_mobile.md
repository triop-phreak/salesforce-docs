---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77463aa4738bd7ec97f69d1796245262f23874ceb195971ea4508c1087acd0d6
title: Optimize Dashboard Visibility for Mobile Devices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_lwc_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_lwc_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 023fdb99c6212afefc3b17f9a13d9e2aa5b4cb9a03cb165a466ddf9ec29a833e
description: Show embedded Tableau Next dashboards directly within your mobile Lightning pages. Widgets automatically adjust to compact screen sizes to deliver optimal readability and layouts on phones and tablets. This bridges the gap for mobile users, ensuring consistent data access and informed decision-making anywhere.
products:
  - Tableau Next
release: "264"
---
# Optimize Dashboard Visibility for Mobile Devices

Show embedded Tableau Next dashboards directly within your mobile Lightning pages. Widgets automatically adjust to compact screen sizes to deliver optimal readability and layouts on phones and tablets. This bridges the gap for mobile users, ensuring consistent data access and informed decision-making anywhere.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62387e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62387e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62387e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Open the Lightning App Builder and select the page you want to update.
2. Find the Tableau Next Dashboard component and add it to the page.
    
    ![Tableau Next Lightning Web Components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_lwc_mobile.png)
3. In the component configurations, click **Dashboard** and select the dashboard you want to show.
    
    ![Searching for a dashboard on the lightning web page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_lwc_mobile_2.png)
4. Adjust the presentation with the **Height** option.
5. As an option, click **Hide Dashboard Header** to obscure the dashboard name from the page layout.
6. To reset a filter on an embedded dashboard, click Reset View.
    
    ![Reset view button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_lwc_mobile_4.png)
7. Select the **Phone** or **Tablet** view to rearrange the dashboard layout for mobile devices.
    
    ![Searching for a dashboard on the lightning web page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_lwc_mobile_3.png)

#### See Also

- [_Salesforce Help_: Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)