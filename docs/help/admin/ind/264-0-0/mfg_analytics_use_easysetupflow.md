---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2c3697f501374e885a3aa0392498cc2bfc33d48673977980451edf4f56fb684
title: Set Up Analytics for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_analytics_use_easysetupflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_analytics_use_easysetupflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c2a499849ae0877b3b69a5aa9398954bd4fd3197f616b6169ab151f6c4f52d4
description: You can easily complete all the actions required to set up the Analytics for Manufacturing app using the one-page setup flow.
products:
  - Manufacturing
release: "264"
---
# Set Up Analytics for Manufacturing

You can easily complete all the actions required to set up the Analytics for Manufacturing app using the one-page setup flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Manufacturing Cloud and CRM Analytics are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122009e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122009e47 ">To set up Analytics for Manufacturing and assign permission sets to
              users:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122009e47 ">CRM Analytics Plus Admin AND Analytics for Manufacturing Admin</td>
          </tr>
        </tbody>
      </table>

To enable CRM Analytics and set up Analytics for Manufacturing:

1. From Setup, in the Quick Find box, enter Set Up CRM Analytics for Manufacturing, and select **Set Up CRM Analytics for Manufacturing**.
2. To get CRMA analytics admin and Analytics for Manufacturing admin permissions to set up Analytics, click **Assign Permission Set** in the Get Started with CRM Analytics for Manufacturing section. Assign CRMA Analytics Plus Admin and Analytics for Manufacturing Plus Admin permission sets.
    
    You can assign the Manufacturing Analytics Admin permission set to users who manage analytics and assign the Manufacturing Analytics User permission set to users who view analytics, from the Get Started with CRM Analytics for Manufacturing section.
3. To enable CRM Analytics in Salesforce, click **Enable CRM Analytics.**
    
    After assigning permission sets and enabling CRM Analytics, you can check the Analytics for Manufacturing app's installation status in the Requests tab. From Setup, select Auto-Installed Apps, and open the Requests tab. When the installation is complete, open the Applications tab to view the Analytics for Manufacturing app. You can also access the dashboards from the App Launcher. From Analytics Studio, select Analytics for Manufacturing, and then select Dashboards.
4. To add Analytics for Sales Agreements to your app, follow the instructions in the Get Analytics on Sales Agreements section.
5. To add Analytics for Account Manager Targets to your app, follow the instructions in the Get Analytics on Account Manager Targets section.
6. To add Analytics for Account Forecasts to your app, follow the instructions in the Get Analytics for Account Forecasts section.
7. To select the required Manufacturing Einstein Discovery stories to your app, follow the instructions in the Add an Einstein Discovery Story to Your App section.
    
    Select Einstein Discovery stories only if you have sufficient data to install them successfully. If not, the app creation fails. Install with Einstein Discovery stories when you have minimum 300 rows of data.
8. To add Rebate Analytics to your app, follow the instructions in the Get Analytics for Rebate section.
9. To select a security predicate to determine users’ access to sales agreements and account forecasts data, follow the instructions in the Configure Data Access for Sales Agreements and Account Forecasts Analytics section.
10. To select a currency for your app, follow the instructions in the Select a Currency section.
11. After you complete all the required steps, turn on Install to install the CRM Analytics for Manufacturing App. If the app doesn’t have sufficient prerequisites, the installation is skipped with a message explaining the steps to meet the prerequisites.

To see your data in the dashboards after you install the Analytics for Manufacturing app, you must schedule your app to refresh.