---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5df3eb018832dff9cfbfb554dcb3dd6354d859535506ce2d1e40c569bc6d6ade
title: Set Up CRM Analytics for Warranty Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_analytics_setup_warranty_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_analytics_setup_warranty_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e98f66af891fa669eb3d36ee9116cc65bd258de3d118426c5b4ce157397e9460
description: You can easily complete all the actions required to set up the CRM Analytics for Warranty Lifecycle Management using the one-page setup flow.
products:
  - Manufacturing
release: "264"
---
# Set Up CRM Analytics for Warranty Lifecycle Management

You can easily complete all the actions required to set up the CRM Analytics for Warranty Lifecycle Management using the one-page setup flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Manufacturing Cloud and CRM Analytics are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79834e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79834e47 ">To set up CRM Analytics for Warranty Lifecycle Management and assign permission
              sets to users:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79834e47 ">CRM Analytics Plus Admin AND Analytics for Manufacturing Admin or RI for
              Manufacturing Admin</td>
          </tr>
        </tbody>
      </table>

To enable CRM Analytics and CRM Analytics for Warranty Lifecycle Management:

1. From Setup, in the Quick Find box, enter Set Up CRM Analytics for Warranty Lifecycle Management, and select **Set Up CRM Analytics for Warranty Lifecycle Management**.
2. To get CRMA analytics admin and Analytics for Manufacturing admin permissions to set up Analytics, click **Assign Permission Set** in the Get Started with CRM Analytics for Manufacturing section. Assign CRMA Analytics Plus Admin and Analytics for Manufacturing Plus Admin or RI for Manufacturing Admin permission sets.
    
    You can assign the Manufacturing Analytics Admin or RI for Manufacturing Admin permission set to users who manage analytics and assign the Manufacturing Analytics User or RI for Manufacturing User permission set to users who view analytics, from the Get Started with CRM Analytics for Warranty Lifecycle Management Setup section.
3. To enable CRM Analytics in Salesforce, click **Enable CRM Analytics.**
4. To select a security predicate to determine users’ access to warranty lifecycle data, follow the instructions in the Configure Data Access for Warranty Lifecycle Management Analytics section.
5. After you complete all the required steps, turn on Install to install the CRM Analytics for Warranty Lifecycle Management app. If the app doesn’t have sufficient prerequisites, the installation is skipped with a message explaining the steps to meet the prerequisites.
    
    After assigning permission sets and enabling CRM Analytics, you can check the CRM Analytics for Warranty Lifecycle Management app's installation status in the Requests tab. From Setup, select Auto-Installed Apps, and open the Requests tab. When the installation is complete, open the Applications tab to view the CRM Analytics for Warranty Lifecycle Management app. You can also access the dashboards from the App Launcher. From Analytics Studio, select CRM Analytics for Warranty Lifecycle Management, and then select Dashboards.

To see your data in the dashboards after you install the CRM Analytics for Warranty Lifecycle Management app, you must schedule your app to refresh.