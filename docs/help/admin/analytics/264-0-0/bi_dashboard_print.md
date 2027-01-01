---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daab3c56ff269e63788405a32dd280c3451e657c58679c87033383b2161d8502
title: Create PDF Files and Print Your Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_print.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_print.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a74c2079e435ed37f7e179917d7d4a191242790f810450c1e8a45c479b2eecc
description: Dashboards are printer-friendly, and you can print or save PDF files of dashboards from your browser.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create PDF Files and Print Your Dashboards

Dashboards are printer-friendly, and you can print or save PDF files of dashboards from your browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115896e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115896e73 ">To print CRM Analytics dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115896e73 ">Use CRM Analytics</td>

          </tr>
        </tbody>
      </table>

Printing is available in the dashboard preview mode in CRM Analytics Studio.

1. Click ![Overflow actions icon (three dots, on the right side of the icons bar)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dots_icon.png) to open the menu, and select **Print Preview**.
    
    ![Print Preview selected in the dropdown action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_action_menu_print_preview.png)
    
    A snapshot of your dashboard opens.
2. Click **Print** to open your browser’s print dialog, where you can send the image to your printer or save it as a PDF file. To print wide dashboards, click the Use Full Width ![Use Full Width button.)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_print_full_width.png) button. To include background color or images, click **More settings** and select **Background graphics**.
    
    The Cancel button closes the print preview and returns you to the running dashboard.

When printing a dashboard, consider the following.

- Printing is supported in Chrome browsers only.
- The Print action is not included with embedded dashboards.
- The print is a snapshot of the dashboard with your current filters and selections. If a widget is scrollable, only the current view of the widget prints. If the dashboard has multiple pages, only the currently open page prints.
- Colors and page orientation are based on your print settings.