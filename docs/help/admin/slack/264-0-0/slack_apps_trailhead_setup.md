---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4beabd4ae9ea08d3eac429ed1a8481f141e1671ce9a027b0c0075a66fad7ad2
title: Connect the Trailhead App in Slack to a Trailhead or Enablement Site (myTrailhead) Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_trailhead_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_trailhead_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: facec6d0979cf1330e499269a65a9dffb2876062225d00f0913d3bf44dc62606
description: Install the Trailhead app in your Slack workspace and connect to a Trailhead or enablement site (myTrailhead) account.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Connect the Trailhead App in Slack to a Trailhead or Enablement Site (myTrailhead) Account

Install the Trailhead app in your Slack workspace and connect to a Trailhead or enablement site (myTrailhead) account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26775e43">User Roles and Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 "><strong>Enablement Site User Roles</strong></td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 ">This topic supports these enablement site roles:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 ">
              <ul>
                <li>Content Creators</li>
                <li>Learners</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 "><strong>Required System Permissions</strong></td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 ">To access content on your enablement site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26775e43 ">Permission to access at least one content collection</td>
          </tr>
        </tbody>
      </table>

You can connect a Trailhead or enablement site account using the Slack desktop, mobile, and web apps. The information that you provide for connecting an account depends on which account you’re connecting to:

- To connect a Trailhead account, provide your Trailhead login credentials.
- To connect an enablement site account for a site that uses Trailblazer.me (TBID) authentication, provide your enablement site's login credentials.
- To connect an enablement site account for a site that uses Salesforce Identity for Enablement authentication, provide the login URL that you receive from your Salesforce admin.

To connect your account:

1. From the Slack Marketplace, search for Trailhead.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)
    
    Important A Slack admin must approve the app before it’s available in your workspace.
2. To connect a Trailhead account or an enablement site that uses TBID authentication, complete these steps.
    1. From the Apps section in the Slack sidebar, select **Trailhead**.
    2. On the Home tab, click **Connect Your Account**. Slack opens a new tab in your browser.
        
        ![The Home tab in the Trailhead Slack app, showing the Connect Your Account button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/trailhead_mth_connect.png)
    3. Review the permissions that the Trailhead app is requesting, and click **Allow**.
    4. Log in with your Trailhead or enablement site credentials.
    5. Select your public Trailhead account or private enablement site subdomain name.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
        
        Note This selection determines which account to use for viewing and searching content in the app. Later, you can switch between Trailhead and your enablement site on the Settings tab in the Trailhead Slack app.
3. To connect an enablement site that uses Salesforce Identity for Enablement authentication, complete these steps.
    1. Enter /trailhead-login in any Slack message, and pass the enablement site's login URL as a parameter. Use the login URL that you receive from your Salesforce admin.
        
        For example, to connect to an enablement site with the My Domain login URL https://purealoe.my.salesforce.com, enter:
        
        ```
        /trailhead-login https://purealoe.my.salesforce.com
        ```
    2. Review the permissions that the Trailhead app is requesting, and click **Allow**.
    3. Log in with your enablement site credentials.
    4. Select your enablement site subdomain name.

After you connect your account, return to your Slack workspace where you can use the Trailhead app's Home tab to:

- Search for trails, modules, projects, or Trailblazer Community feed items such as posts or questions. You can also search from any channel using the command /trailhead-search.
- Favorite trails, modules, or projects.
- View assigned or in-progress modules and trailmixes.
- Share a trail, module, project, or Trailblazer Community feed item to a channel or direct message.
- Navigate to content on Trailhead or your enablement site.
- Receive reminders for completing in-progress modules (Trailhead content only).
- Update the app’s settings, including which account—Trailhead or enablement site—to use with the app.

When you search for or share content in the Trailhead Slack app, your experience can be affected by the type of account you connected and the content you're accessing. See [Limitations for Searching and Sharing with the Trailhead App in Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_trailhead_search.htm&release=264.0.0&type=5 "When you search for or share content in the Trailhead Slack app, your experience can be affected by the type of account you connected and the content you're accessing.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_tip.png)

Tip If you're new to Trailhead, first complete the recommended quick look modules for Trailhead and Trailblazer Community. Then, the other options for viewing and filtering content become available on the Home tab.

#### See Also

- [Limitations for Searching and Sharing with the Trailhead App in Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_trailhead_search.htm&release=264.0.0&type=5 "When you search for or share content in the Trailhead Slack app, your experience can be affected by the type of account you connected and the content you're accessing.")
- [Authentication Providers for Your Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_set_up_authentication_provider_for_your_subdomain.htm&type=5&language=en_US)