---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb23581bff8654658bf2c9c8e5318e31d6e615f5ada73cb1e19531f4f1956c7e
title: Initiate App Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_initiate_app_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_initiate_app_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 552f3aed0088ba8f0f0ba9d0ae332a3c24b09fe5c51ec334de41c9eb7e156290
description: After you set up the objects and fields and create at least one active category, you can initiate the request to create a CRM Analytics app for the configuration. You can also preview the app or check the status of the app—all without leaving the guided setup.
products:
  - Financial Services
release: "264"
---
# Initiate App Creation

After you set up the objects and fields and create at least one active category, you can initiate the request to create a CRM Analytics app for the configuration. You can also preview the app or check the status of the app—all without leaving the guided setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167776e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167776e63 ">To initiate the app creation and to preview the app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167776e63 ">RI for Fins Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Revenue Management Setup page, click **Create App**.
    
    The app creation takes a while to complete. To get the latest app status, refresh the page.
2. To monitor the app, from Setup, in the Quick Find box, enter Auto-Installed Apps, and then select **Auto-Installed Apps**.
3. If an app already exists, and if you want to create an app with new configurations, first delete the existing app.
    1. Set up the objects and fields and create at least one active category.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note After you set up objects and fields and create categories, if you modify the Revenue Data Source object in the Set Up Objects and Fields step, the category configuration is cleared.
    2. On the Revenue Management Setup page, from the Delete the Existing App step, click **Delete Existing App**.
    3. To initiate the request to create an app for the new configurations, click **Create App**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note You can delete the app only if you created at least one active category. Deletie can’t be undone.
4. After the app is created, to preview the prebuilt dashboard, click **Preview Dashboard.**
5. To launch the app from the App Launcher, find and select **Revenue Management Dashboards**.