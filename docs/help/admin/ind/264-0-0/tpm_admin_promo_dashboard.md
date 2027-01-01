---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2a98db2fc873b0fa08b54e611bc0dbc42e9f216d444263acb906084095ea16f
title: Add Interactive Dashboards to Your Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_promo_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_promo_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f0c2133732638ed8a839e2622ceeeeae7eac993278e0906eed3c2af02f22580
description: Add an interactive dashboard to a promotion’s edit page to see interactive visualizations of your promotion's displayed data and related records.
products:
  - Consumer Goods
release: "264"
---
# Add Interactive Dashboards to Your Promotions

Add an interactive dashboard to a promotion’s edit page to see interactive visualizations of your promotion's displayed data and related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52699e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52699e38 ">To create and customize CRM Analytics apps, dashboards, datasets and data
              flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52699e38 ">CRM Analytics Platform Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52699e38 ">To view CRM Analytics apps and dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52699e38 ">CRM Analytics Platform User</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to an existing promotion and click **Edit**.
2. Select the gear icon in the upper-right corner, and select **Edit Page**.
3. From the list of components, drag the TPM Promotion Analytics Dashboard to the page layout.
4. In the page layout, select the **TPM Analytics Dashboard** component and define its attributes.
    
     
    | Property | Details |
    | --- | --- |
    | Dashboard Developer Name | Enter a name for the dashboard. |
    | Height | Specify the height of the dashboard, in pixels. The default is 300. |
    | Filter | Enter JSON strings to specify types of filters or dashboard selections. Use promotion filter variables to view the data displayed on your page while you're editing a promotion. |
    | Show Share Icon | If you show the Share icon on the dashboard, users can post to Chatter and download images and data. The minimum dashboard height is 612 pixels. |
    | Show Title | Control the visibility of the dashboard title. |
    | Show Header | Control the visibility of the dashboard header. When you select this option, the dashboard is displayed with a header bar that includes the Open in Analytics icon, the date and time when the dashboard’s data was updated, and the dashboard views menu. The header bar also appears if either Show Sharing Icon or Show Title is selected. |
    | Opens Dashboard | Specify where links from the dashboard to other assets are opened. |
    | Open Links in New Windows | When you select this option, links open in new windows. Otherwise, a link opens in the same window. |
    | Hide On Error | Control whether users see a dashboard that has an error. When you select this option, the dashboard doesn’t appear on the page if it has an error. Otherwise, the dashboard appears but doesn’t show data. An error can occur when a user doesn't have access to the dashboard or it’s been deleted. |
    | Enable Notifications | Allow users with permission to set conditions and get notified about updates to dashboard widgets. When **Show Header** is selected, this option also shows the notifications icon in the dashboard header, which opens the notifications management panel for editing and deleting notifications. If you enable Show Header, it’s recommended that the dashboard is at least 400 pixels in width to accommodate the management panel. |
    | Enable Subscriptions | Allow users with permission to subscribe for periodic email updates on dashboard widgets. When **Show Header** is selected, this option also shows the subscriptions icon in the dashboard header, which opens the subscriptions management panel for editing and deleting subscriptions. If you enable Show Header, it’s recommended that the dashboard is at least 400 pixels in width to accommodate the management panel. |
    | Set Component Visibility | Control when a dashboard appears by adding filter conditions and logic to its properties. |

- **[Promotion Filter Variables](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_promo_dashboards_filters.htm&release=264.0.0&type=5)**  
    Add promotion filter variables to your TPM Promotion Analytics Dashboard to view the data displayed on your page while you’re editing a promotion.