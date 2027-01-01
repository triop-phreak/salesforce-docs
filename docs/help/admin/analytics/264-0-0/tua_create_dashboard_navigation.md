---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f5ce92c7c8e04bfdb01f915510e164f058a40f18ca72dec20c8b1f0c57b66c9
title: Build Automated Navigation for Multi-Page Tableau Next Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_navigation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_navigation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff88286b85ac78d06ffe0942b6827e34f4d7b48b441e608947283e3cba096bde
description: Use the Navigation widget to transform dashboard pages into a horizontal navigation bar. The Navigation widget automatically scales with new dashboard pages. You can also hide or rearrange pages as you want them to appear in the bar.
products:
  - Tableau Next
release: "264"
---
# Build Automated Navigation for Multi-Page Tableau Next Dashboards

Use the Navigation widget to transform dashboard pages into a horizontal navigation bar. The Navigation widget automatically scales with new dashboard pages. You can also hide or rearrange pages as you want them to appear in the bar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38212e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38212e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38212e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Add the Navigation widget ![Navigation widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_navigation.png) to your dashboard. The widget instantly populates with your current dashboard pages.
    
    ![Navigation widget with four buttons for each dashboard page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_navigation_2.png)
2. To update a specific button label on the navigation widget, change the page name or click the button's pencil in the Widget panel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Changing a page name automatically updates the button label. However, changing the button name doesn't update the corresponding page.
3. To reorder buttons appear in the navigation bar, use the page handles to move them into position.
    
    ![Summary widget properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_navigation_3.png)
4. To update a button's visibility, click the page's eye icon in the navigation bar.
5. The navigation widget appears with a default design. To change its look, click the **Style** tab to change settings such as, borders, text fonts, and colors.
6. Click **Add to All Pages** to ensure the navigation bar remains available across your entire dashboard.