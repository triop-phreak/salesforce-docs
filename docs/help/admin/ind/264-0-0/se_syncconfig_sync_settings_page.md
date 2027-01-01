---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 000949ecd31ed4c40bc1433f5be91ad007e7c48a4c03566bff48651ba7ee1a64
title: Sync Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_syncconfig_sync_settings_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_syncconfig_sync_settings_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 959ac3411e4c204db1712434d68b064a27bdf6ce4a7076bd4365118aba1a92ed
description: Manage sync-related settings for the Consumer Goods Cloud mobile app from the Sync Settings page.
products:
  - Consumer Goods
release: "264"
---
# Sync Settings

Manage sync-related settings for the Consumer Goods Cloud mobile app from the Sync Settings page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Get a consolidated view of the most relevant sync features and manage their settings on the Sync Settings page. Optimize your sync experience by downloading only relevant incremental data and setting a threshold on the maximum users who can sync simultaneously. Make Lightning Web Component (LWC)-based custom features available in the Consumer Goods Cloud mobile app. Customize print layout in the customization layer and print documents from the app by using Bluetooth thermal printers. Use Agentforce from the sidebar to access agentic experience.

The Sync Settings page on the Sync Configuration tab page provides the flexibility to configure sync features and determine their usage for all users or specific users. Automatic Trace Mode and Validate Inputs sync settings are enabled for everyone by default. Admins can turn on other settings on this page as needed.

After every upgrade of the Sync Management app, existing users need to manually turn on the enhanced sync settings.

- **[Calculate Sync Time with CPU Time](https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_calculate_cpu_time.htm&release=264.0.0&type=5)**  
    Protect your system from reaching potential Apex CPU governance limit exceptions by incorporating a buffer in the calculation of sync execution time.
- **[Queue Sync Users at Maximum Limit](https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_queue_sync_users_max_limit.htm&release=264.0.0&type=5)**  
    Prevent overloading the system and maintain optimal performance when the number of sales reps initiating sync simultaneously from their mobile devices exceeds the configured limit.
- **[Agentforce Sidebar](https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_agentforce_sidebar.htm&release=264.0.0&type=5)**  
    Users can get agentic insights real time, automate tasks, and run data queries on the Agentforce sidebar in tablets without leaving the current page in the Consumer Goods Cloud mobile app.
- **[Bluetooth Thermal Printer](https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_bluetooth_thermal_printing.htm&release=264.0.0&type=5)**  
    Configure print layout and print documents from your Consumer Goods Cloud mobile app through Bluetooth thermal printers.
- **[Integrate Agentforce in CG mobile app](https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_integrate_agentforce_mobile_app.htm&release=264.0.0&type=5)**  
    Sales reps can now use agentic capabilities directly in their Consumer Goods Cloud mobile app.
- **[Integrate LWC With CG Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_integrate_lwc_with_cgcloud_offline_mobile_app.htm&release=264.0.0&type=5)**  
    Enable Lightning web component features to display in the CG Cloud offline mobile app in integrated mode.