---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce59a97c1bc58eeb3df419659371e62119dbd74f3a7fe4902fa0a160466c3283
title: Connect AWS Quick to Salesforce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 363ab6c6890c72a8a33d0fc7bc9458c40c30bc253a2a0c464fc7ee53c9185517
description: In AWS Quick, create the Salesforce connector with your org's external client app. Then choose how AWS Quick handles Salesforce write actions, and roll out the connector to your users.
products:
  - Platform
release: "264"
---
# Connect AWS Quick to Salesforce (Beta)

In AWS Quick, create the Salesforce connector with your org's external client app. Then choose how AWS Quick handles Salesforce write actions, and roll out the connector to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6701e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6701e79 ">To create the connector in AWS Quick:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6701e79 ">AWS Quick Author role or higher </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin:

- If you use the AWS Quick desktop app, make sure you're logged in to the web browser as the same user.
- Get the consumer key, the consumer secret, and the My Domain URL from your Salesforce admin. See [Finish Setting Up the External Client App for AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_finish_eca.htm&release=264.0.0&type=5 "Salesforce Go creates the AWS Quick Integration external client app, but you add your AWS Quick callback URL and turn on the client credentials flow. Then, give the consumer key and secret to the person who creates the connector in AWS Quick.").

## Create the Connector

1. In AWS Quick, click **Customize**. Then click **Connectors**.
2. On the **Connectors** page, click **Create** and select **Cloud connector**.
    
    If you're using the AWS Quick desktop app, this opens a new page in your web browser.
3. Search for **Salesforce (Beta)** and create the connector.
4. On the **Authenticate** page, enter a name for the connector.
5. For **Auth configuration**, select **Custom OAuth app**.
    
    Don't select **Default OAuth app**. It requires a separate AgentExchange package and doesn't use the external client app that Salesforce Go created.
6. For **Connection type**, select **Public**.
7. Enter these values.
    1. **Base URL**: Leave the prefilled value, https://api.salesforce.com/platform/mcp/v1/platform/headless-360.
    2. **Client ID**: Enter the consumer key.
    3. **Public OAuth client**: Leave unselected.
    4. **Client secret**: Enter the consumer secret.
    5. **Token URL**: https://<your-my-domain>/services/oauth2/token
    6. **Authorization URL**: https://<your-my-domain>/services/oauth2/authorize
8. Check that the **Redirect URL** that AWS Quick shows exactly matches a callback URL in the external client app. If it doesn't, send the Redirect URL to your Salesforce admin to add. Wait for them to save it before you continue.
    
    Changes can take up to 30 minutes to take effect.
9. Click **Continue** to go to the **Sign In** page. When prompted, log in to Salesforce, and allow access.

## Set Tool Restrictions

Choose how AWS Quick handles the Salesforce tools that read and change data, including whether users approve changes.

With **Always ask**, AWS Quick asks users to approve each use of a tool before it runs. With **Let users choose**, each user decides whether AWS Quick asks them to approve each use of a tool before it runs.

1. On the **Permissions** page, under **Read tools**, choose **Let users choose** or **Always ask** for `describe`, `discover`, and `dispatch_readonly`.
    
    Skills need `dispatch_readonly` to read Salesforce data.
2. Under **Write tools**, select either **Let users choose** or **Always ask** for `dispatch`, the tool that creates and updates Salesforce records.

## Roll Out the Connector

1. On the **Share** page, choose who can use the connector. By default, only you can use it. To share it, turn on **Share with all Quick users**, or add specific users and groups.
    
    Users also need the Salesforce in AWS Quick User permission set in Salesforce. Each user logs in with their own Salesforce credentials.
2. Click **Done**.

Next, share [Log In to Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_log_in.htm&release=264.0.0&type=5 "Connect AWS Quick to your Salesforce account so you can work with your Salesforce data in AWS Quick.") with your users.