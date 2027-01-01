---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6795c10d2499f5982e8644486405201fe21b5fb1a03642dc98c7cf59087c805c
title: Connect the Salesforce for Slack App to a Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 856f043d48278332431d5c18859fe8f747b50017b7be6f2f8e74d9fa3a6981c1
description: Use the Salesforce for Slack app to authenticate across Salesforce for Slack integrations. After you connect the app to Salesforce, you don’t need to authenticate to the other apps in your workspace.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Connect the Salesforce for Slack App to a Salesforce Org

Use the Salesforce for Slack app to authenticate across Salesforce for Slack integrations. After you connect the app to Salesforce, you don’t need to authenticate to the other apps in your workspace.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note Salesforce for Slack is a legacy app that is installed from the Slack Marketplace. For the newest experience, start with Sales Cloud in Slack.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23494e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23494e52 ">To connect Salesforce for Slack to a Salesforce org:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23494e52 ">Connect Salesforce with Slack</td>
          </tr>
        </tbody>
      </table>

A Slack admin must approve and install Salesforce for Slack before it’s available in your workspace.

You can connect Salesforce for Slack to a Salesforce org by entering /sfhq-connect and following the on-screen instructions. If you're already connected, this slash command replies with your connection status.

Alternatively, to connect to a Salesforce org:

1. From the Apps section in the Slack sidebar, select **Salesforce**.
2. On the App Home tab, click **Connect your account**.
3. In the browser window, click **Connect**.
4. Enter your Salesforce username and password, and click **Log In**.
    
    If your org uses a custom domain, log in by clicking **Use Custom Domain** instead.
5. Select the workspace where you want to use the app and allow access.
6. When prompted to give the app access to your workspace, click **Allow**.
7. Salesforce prompts you that Slack wants to access your Salesforce account. Select **I agree to allow Slack to access my Salesforce account**, and then click **Allow**.

Salesforce for Slack is now connected to Salesforce, and the browser redirects you back to the app in Slack.

#### See Also

- [Salesforce for Slack App User Mappings](https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_shared_mapping.htm&release=264.0.0&type=5 "The Salesforce for Slack app shared user mapping enables a Slack user to authenticate to a Salesforce org one time for all Salesforce for Slack integrations. The apps must be installed in the same Salesforce org within the same Slack workspace. When a user authenticates successfully to Salesforce for Slack, the user mapping is created.")