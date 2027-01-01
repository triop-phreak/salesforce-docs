---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29e33c18f13215bacd448b588e106bde8162c1d4a12e0100140876212141674e
title: Set Up a Custom Slack App for IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_slack_custom_app_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_custom_app_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1142d6433a4ea98a302fa4f8d22eff73b85d1451b545e1a80ec33f8a0e5e81d0
description: Use your own Slack app to provide IT support with your company's app branding and customizations. Set up and configure the app in Slack and obtain the credentials to connect it to a Salesforce messaging channel.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up a Custom Slack App for IT Service

Use your own Slack app to provide IT support with your company's app branding and customizations. Set up and configure the app in Slack and obtain the credentials to connect it to a Salesforce messaging channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service and the Slack Notifications for Employees Add-On.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d104353e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104353e72 ">To set up a custom Slack app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104353e72 ">Admin access to the Slack workspace or Enterprise Grid</td>

          </tr>
        </tbody>
      </table>

Before you begin, have access to the Slack workspace where you want to install the app.

1. Navigate to the [Slack API console](https://api.slack.com/apps/) and create an app for your workspace.
    1. Click **Create New App**.
    2. Select **From scratch** or use the AI agent app template.
2. Under Your Apps, open your app.
3. In the app settings, open **OAuth & Permissions**. Under **Bot Token Scopes**, click **Add an OAuth Scope** and add these scopes.
    
    - `app_mentions:read`
    - `assistant:write`
    - `channels:join`
    - `channels:manage`
    - `channels:read`
    - `chat:write`
    - `chat:write.public`
    - `groups:read`
    - `im:history`
    - `mpim:history`
    - `mpim:read`
    - `team:read`
    - `users:read`
    
    Bot token scopes specify what your app can access and do in Slack. See [Scopes](https://docs.slack.dev/reference/scopes/) in Slack documentation.
4. In the app settings, open **Socket Mode** and verify that **Enable Socket Mode** is turned off.
5. Configure event subscriptions so Slack sends messages to Salesforce.
    1. In the app settings, open **Event Subscriptions** and turn on **Enable Events**.
    2. For **Request URL**, enter https://imr.lm.sfdc.sh/imr/v1/sl/event and complete URL verification.
        
        For Slack’s URL verification procedure, see [Using HTTP Request URLs](https://docs.slack.dev/apis/events-api/using-http-request-urls/).
    3. Under **Subscribe to bot events**, add these events.
        
        - `app_home_opened`
        - `app_mention`
        - `message.im`
    4. Save your changes.
6. Install the app in your target Slack workspace. In **OAuth & Permissions**, click **Install to Workspace** and complete the authorization prompts.
    
    For more information, see the Installing and authorizing the app section of [Creating an app from app settings](https://docs.slack.dev/app-management/quickstart-app-settings/) in Slack documentation.
7. Copy and save the following credentials. You’ll need them to connect the app to Salesforce in the next topic.
    
    - In **Basic Information**, under **App Credentials**, copy the app ID.
    - In **OAuth & Permissions**, under **OAuth Tokens**, copy the **Bot User OAuth Token**. Bot tokens begin with `xoxb-`.
    - In **Basic Information**, under **App Credentials**, copy the signing secret.
    
    For more information about bot tokens, see [Tokens](https://docs.slack.dev/authentication/tokens/) in Slack documentation.

Follow the customer-managed app option in [Configure a Slack Unified Messaging Channel](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_channel_setup.htm&release=264.0.0&type=5 "Connect your Slack app through Unified Messaging so your employees can get help from Agentforce and support reps in the same conversation. Use either the Salesforce-managed app or your own Slack app as the messaging channel. Configure conversation routing and human handoff for your support team.") to connect the app and configure routing.