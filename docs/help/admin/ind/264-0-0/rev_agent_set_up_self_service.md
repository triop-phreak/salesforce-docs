---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ce4ab06df85024307d90268e81d226f2807c2784d163fd6a286bbfacc6cbc48
title: Set Up the Self-Service Quoting Community Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_set_up_self_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_set_up_self_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b54cacc1e3eaac63fd089536d18ee42d9761e1974d5f9d4c2d4179fe8c784d13
description: Create the Self-Service Quoting Community Agent from a template, and connect it to a messaging channel and fallback queue. Then set up the community users and public site buyers use to reach it.
products:
  - Revenue Cloud
release: "264"
---
# Set Up the Self-Service Quoting Community Agent

Create the Self-Service Quoting Community Agent from a template, and connect it to a messaging channel and fallback queue. Then set up the community users and public site buyers use to reach it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>, Agentforce Service Agent add-on, Einstein Agent User, Customer Community Plus, and Customer Community licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142090e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e81 ">To create an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e81 ">
              <p>Agentforce Service Agent Configuration</p>
              <p>Agentforce Service Agent Object
                Access</p>
              <p>Agentforce Service Agent User</p>
              <p>Revenue Cloud Self-Service Agent
                Access</p>
              <p>Agentforce Default Admin</p>
              <p>Create Orders from Quote for Customer Community
                Plus User</p>
              <p>Price and Tax Calculations for Customer Community Plus User</p>
              <p style="margin-bottom:0;">Product
                Catalog Management Viewer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e81 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e81 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

## Create the Agent

1. [Set Up Agentforce for Revenue Management](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&language=en_US&type=5).
2. Create the Self-Service Quoting Community Agent from its template, and activate it.
3. Select an existing Einstein Agent User or create a new one specific to your Self-Service Quoting Community Agent.
4. Assign the Agentforce Service Agent Object Access, Agentforce Service Agent User, and Revenue Cloud Self-Service Agent Access permissions sets to the Einstein Agent User. These are the permissions that the agent will specifically hold.

## Deploy your Agent on a Customer Site

Deploy the agent natively on an Experience Cloud site through Embedded Messaging so that it can interact with authenticated buyers.

Use your existing customer portal, or create an Experience Cloud site from any template that supports member login, such as Build Your Own (LWR). To set up the site, follow [Set Up an Experience Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US), and then complete the following steps.

1. From Setup, in the Quick Find box, search and select **All Sites**.
2. Click **Workspace** next to the site's URL and select **Administration** tile.
3. Click **Activate**.
4. From Builder, in Settings, select **Security and Privacy**.
5. Under Trusted Sites for Script, select **Add Trusted Site**.
6. Add a trusted site for your org's `.salesforce-scrt.com` domain. This allows this site’s pages to load scripts from this domain.
7. Click **Activate** and select **Save**.
8. Add a second trusted site for your Experience Cloud site's own domain. For example `https://orgname.site.com`.
9. Click **Activate** and select **Save**.
10. Add the domains that your site's pages connect to, frame, or load images from as [trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US). Then add the domains that call your org's APIs to the [Salesforce CORS Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.extend_code_cors.htm&type=5&language=en_US).

## Set Up Messaging Channel

Connect the agent to a messaging channel so buyers can reach it, and route unresolved conversations to a fallback queue.

1. From Setup, in the Quick Find box, search and select **Messaging Settings** and [turn on Messaging](https://help.salesforce.com/s/articleView?id=service.livemessage_enable.htm&type=5&language=en_US).
2. [Create a routing configuration](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&type=5&language=en_US).
3. Create a fallback queue.
    1. From Setup, in the Quick Find box, find and select **Queues**.
    2. Click **New** and enter the required details.
    3. Select **Messaging User** and **Messaging Session** as Supported Objects.
    4. Select the routing configuration you created.
    5. Click **Save**.
4. [Create an enhanced chat channel](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&type=5&language=en_US) and set up routing to the channel.
    1. Set Deployment Type as **Web**.
    2. Set Routing Type to **Agentforce Service Agent**.
    3. Select the agent you activated.
    4. Select the fallback queue you created.
    5. Select the routing configuration you created.
    6. Click **Save**.
    7. Click **Edit** on the channel you created and select **Add User Verification**.
    8. Click **Save**.
    9. Click **Messaging Settings** and select your channel.
    10. Under Embedded Service Deployment, select the channel you created.
    11. Switch to V2 and click **Publish**.
5. Add Embedded Messaging to your site
    1. Under All Sites, click **Builder** next to the site you created.
    2. Click **Components** and drag the Embedded Messaging component into the site footer.
    3. Click the messaging channel you configured and select **Add Credential-based User Verification**.
    4. Select **Always Visible**, under Chat Button Visibility.

## Set Up Escalation

Set up escalation so the agent can hand off conversations to a live support rep.

Set up an Omni-Channel queue and flow by following [Transfer Conversation from an Agent with an Omni-Channel flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&type=5&language=en_US).

This enables the Self-Service Quoting Community Agent to hand off conversations to a live support rep. The rep picks up the conversation with any in-progress quote already attached.

## Set Up Community Users

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Ensure that the Customer Community User, Customer Community Plus User, and Customer Community Plus Login User profiles are available.

1. [Set up a Community User](https://developer.salesforce.com/blogs/developer-relations/2014/06/how-to-provision-salesforce-communities-users) who will interact with the Self-Service Quoting Community Agent.
2. Assign Create Orders from Quote for Customer Community Plus User, Price and Tax Calculations for Customer Community Plus User, and Product Catalog Management Viewer permission sets to the user so that they can create and manage quotes.
3. Whitelist your external user profiles for your Digital Experiences site.
    1. From the Digital Site, on the Admin tab, select **Settings**.
    2. Select **Members** and whitelist the profiles you created.
    3. Click **Save**.
    4. Publish the site.

## Set Up Email Delivery

Configure your email address and deliverability settings so that unauthenticated buyers receive the one-time verification code that confirms their identity with the agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Confirm that each community user's email address is real and verified, including checking the email address of the user associated with the agent's running user.

1. From Setup, in the Quick Find box, search and select **Organization-Wide Email Addresses.**
2. Click **Add** or **Edit** an address.
    1. If the agent's running user has the default `noreply@salesforce.com` address, set Purpose to **Default No-Reply Address**.
    2. If the agent's running user has a different address, set Purpose to **User Selection**, and add the profiles that send from that address.
3. In the Quick Find box, search and select **Deliverability**.
4. Set Access Level to All Email.
5. To test the one-time verification code, start a conversation as an unverified buyer.
6. Check the inbox for the buyer's email address for a message with the subject line **Your Chatbot Verification Code**. If the message arrives, email delivery is configured correctly.

Buyers can now open the site, log in or verify with a one-time email code, and start a conversation with the Self-Service Quoting Community Agent.