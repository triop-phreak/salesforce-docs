---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22926634f674ccd9629fad4dfef9136fb96b6b5df6781b114d617d08c84882d0
title: Connect to Einstein Activity Capture with a Google Workspace Marketplace App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_setup_google_marketplace_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_setup_google_marketplace_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3d47e81fd3f243e5065d0b341b9afca5817f6066aa93c112db26da1e559a618
description: You can use the Salesforce Einstein Activity Capture app on Google Workspace Marketplace as an authentication method. This method provides controlled access to your Google servers while letting you manage users directly in the Google Workspace Marketplace app.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Connect to Einstein Activity Capture with a Google Workspace Marketplace App

You can use the Salesforce Einstein Activity Capture app on Google Workspace Marketplace as an authentication method. This method provides controlled access to your Google servers while letting you manage users directly in the Google Workspace Marketplace app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106137e126">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106137e126 ">To connect Salesforce to Google:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106137e126 ">Customize Application OR Modify All Data</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106137e126 ">To view the Einstein Activity Capture setup pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106137e126 ">
              <p>View Setup and Configurations </p>
              <p>and</p>
              <p style="margin-bottom:0;">Customize Application OR Modify All
                Data</p>
            </td>
          </tr>
        </tbody>
      </table>

Before you start, make sure that you have global administrator access to your company’s Google account. As a Google global administrator, you directly control what data this Einstein Activity Capture integration can access, and for whom.

1. Log in to Google Workspace Admin console at [https://admin.google.com/](https://admin.google.com/).
2. In the Google Workspace Admin console, create an access group to contain the Einstein Activity Capture users if you don’t have one already.
3. In the Google access group, add the members that have the user accounts that you want to integrate with Einstein Activity Capture.
4. In Salesforce Setup, in the Quick Find box, enter Einstein Activity Capture, and then select **Settings**. If it’s your first time setting up Einstein Activity Capture, the setup flow guides you through the steps. If you already set up Einstein Activity Capture and want to change the authentication method, reset Einstein Activity Capture.
5. Select **Google G Suite** as the email and calendar application.
6. Select **Google Workspace Marketplace App** as your authentication method.
7. Click **Install App** to install the Einstein Activity Capture app from Google Workspace Marketplace.
    
    ![Visual steps to connect to Google and install the Google Workspace Marketplace app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/aac_setup_google_marketplace_connection.png)
8. In Google Workspace, select **Admin install** and then **Continue**.
9. Install the app only for the access group you created in step 2. In Google Workspace, select **Certain groups or organizational units** and follow the prompts to select and save your access group selection.
10. In Salesforce, click **Next**.
11. Follow the remaining Einstein Activity Capture setup steps, including [creating a configuration and adding users to it](https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&release=264.0.0&type=5 "Configurations determine which data gets captured and how it flows between Salesforce and your connected account. You create one configuration during the initial setup and you can add more to customize data capture and sync behavior for specific users or profiles. By default, Einstein Activity Capture syncs events and contacts bi-directionally, though you can edit these settings at any time.").

When you use the Google Workspace Marketplace app authentication method:

- It can take up to 24 hours to establish the connection with your Google Workspace environment. When ready, the connection is listed on each Einstein Activity Capture user’s Connected Accounts page.
- Users who are in configurations with emails enabled are prompted to accept the Einstein Activity Capture terms of service. Until they do, email data isn’t captured.
- Users who have access to Inbox must [connect an account](https://help.salesforce.com/s/articleView?id=sales.aac_connect_additional_accounts.htm&release=264.0.0&type=5 "Depending on how your Salesforce admin configures Einstein Activity Capture, it’s possible that you’re responsible for connecting or reconnecting your Microsoft or Gmail account to Salesforce. If you use Lightning Email and have access to Inbox features, connect an account to Salesforce.") for Inbox to work. Users can connect their primary account or a different account.