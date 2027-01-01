---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33b5dcd83b3f9a26dc8452d8e1882f70eb8552ac4ba40db2c9b6d567f4aa5a71
title: Enable the Channel Management Console and Assign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_prm_setup_cmc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_cmc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2df004915eec68beac53e6f3b069fc068f516aa397372b3800ac402f3871616b
description: To give channel managers access to the Channel Management Console, Salesforce admins must enable the console, assign permissions, and share default components with channel managers, such as the Channel Management Overview Dashboard. Salesforce admins can customize the console some aspects of the console directly from PRM Setup, such as adding custom objects, adding the Leads to Review component, and setting Channel Management as the default app for channel managers. Salesforce admins can customize the console further from the App Builder by altering the Leads to Review component or creating other useful components and adding them to the console.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Enable the Channel Management Console and Assign Permissions

To give channel managers access to the Channel Management Console, Salesforce admins must enable the console, assign permissions, and share default components with channel managers, such as the Channel Management Overview Dashboard. Salesforce admins can customize the console some aspects of the console directly from PRM Setup, such as adding custom objects, adding the Leads to Review component, and setting Channel Management as the default app for channel managers. Salesforce admins can customize the console further from the App Builder by altering the Leads to Review component or creating other useful components and adding them to the console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for channel managers in Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud or Service Cloud. You must have at least one <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14964e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14964e68 ">To set up the console: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14964e68 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter PRM, and then select **Channel Management**.
2. From the Manage Channels from a Console App section, turn on the Channel Management Console.
3. Add custom objects to the console that your channel managers use regularly to manage partners.
    1. From the Add Custom Objects step, click **Go to App Builder**.
    2. Click **Navigation Items** and add objects to the default list.
    3. Click **Save**.
4. [Add the Leads to Review component to the console home page](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_cmc_leads_to_review.htm&release=264.0.0&type=5 "Add the Leads to Review component to the Channel Management Console so channel managers can review deals that partners register from their Experience Cloud sites.").
5. Set Channel Management as the default app for channel managers.
    
    1. Return to the Manage Channels from a Console App section on the Channel Management page from step 2.
    2. From the Set Channel Management as the Default App step, click **Go to Profiles**.
    3. Click **Edit** for the profile that you use for your channel managers.
    
    1. Under Custom App settings, find the Channel Management app and select **Default**.
6. [Share the Channel Management Overview Dashboard with channel managers](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_share_analytics.htm&release=264.0.0&type=5 "Salesforce admins can help channel managers analyze partner performance and activity by giving them access to a collection of predesigned PRM reports and dashboards.").
7. Assign the channel manager permission set to channel managers.
    1. Return to the Manage Channels from a Console App section on the Channel Management page from step 2.
    2. From the Assign the Channel Manager Permission Set to Channel Managers step click **Go to Permissions**.
    3. Select the **Channel Manager** permission set and assign it to channel managers.

After completing setup for the Channel Management Console, channel managers can access the console by searching for Channel Management in the App Launcher. Or, if you set the console as the default app, the console is displayed when channel managers log in to Salesforce.