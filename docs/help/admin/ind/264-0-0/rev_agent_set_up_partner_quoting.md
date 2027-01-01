---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bfb5a022a79066346181a320fd7d594f10f23bf90df9d999f9d5362a79136c2
title: Set Up the Partner Quoting Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_set_up_partner_quoting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_set_up_partner_quoting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02e6a550ed7258c325b35d9539ad2e589d4f4e1d52deed7d3658b43669bda7f7
description: Create the Partner Quoting Agent from a template, add it as a subagent to your Partner Success Agent, and connect it to a messaging channel and site.
products:
  - Revenue Cloud
release: "264"
---
# Set Up the Partner Quoting Agent

Create the Partner Quoting Agent from a template, add it as a subagent to your Partner Success Agent, and connect it to a messaging channel and site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>, Agentforce Service Agent add-on, and Partner Community licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d160632e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160632e81 ">To create agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160632e81 ">
              <p>Agentforce Service Agent Configuration</p>
              <p>Agentforce Service Agent Object Access</p>
              <p>Agentforce Service Agent User</p>
              <p style="margin-bottom:0;">Agentforce Default Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160632e81 ">To create flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160632e81 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

## Create the Agent

1. [Set Up Agentforce for Revenue Management](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&language=en_US&type=5).
2. Create the Partner Quoting Agent from its template, and activate it.
3. Select an existing Einstein Agent User or create a new one specific to your Partner Quoting Agent.
4. Assign the Agentforce Service Agent Object Access and Agentforce Service Agent User permissions sets to the Einstein Agent User. These are the permissions that the agent will specifically hold.
    
    The Partner Quoting Agent can be used as a standalone agent as well as a subagent to the Partner Success Agent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Partner Success Agent will only be available with the [Partner Ecosystem Management license.](https://help.salesforce.com/s/articleView?id=xcloud.pem_parent.htm&type=5&language=en_US)
5. Use the Partner Quoting Agent as a subagent to the Partner Success Agent.
    1. [Set up the Partner Success Agent.](https://help.salesforce.com/s/articleView?id=xcloud.pc_psa_setup.htm&type=5&language=en_US)
    2. Open your Partner Success Agent, and then add the `PortalUserId` and `ContactId` to the agent script.
    3. Select **Add Agent as Subagent**.
    4. Add the Partner Quoting Agent as a subagent. First, send the `PortalUserId` and `ContactId` to the Partner Quoting Agent:
        
        ```java
        connected_subagent PartnerQuotingAgent:
            label: "Partner Quoting"
            target: "agent://PartnerQuotingAgent"
            loading_text: |
                Collaborating with other agents
            description: |
                Helps partners create Revenue Cloud sales quotes from opportunities, apply discounts to quote line items, search product catalog, and view an account's existing assets.
            inputs:
              PortalUserId: linked string
        source: @MessagingEndUser.AuthenticatedEndUserId
        visibility: "Internal"
              ContactId: string = @variables.ContactId
              verifiedAccountName: string = ""
        ```
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note The Partner Quoting Agent gates all quoting behind account authentication using either User ID or Contact ID. Standalone, the agent extracts the user identifier directly from the messaging session, but operating as a subagent under the Partner Success Agent deprives it of direct channel access. Declaring a Portal User ID variable on the Partner Success Agent and passing it down to the subagent ensures reliable authentication because the messaging channel does not consistently populate the Contact ID.
    5. Activate the Partner Success Agent. From here on, the Partner Success Agent calls the Partner Quoting Agent as a subagent for any quoting request.

## Deploy your Agent on a Partner Portal Site

Deploy the agent natively on an Experience Cloud site through Embedded Messaging so that it can interact with partners.

[Set up an Experience Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).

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

Connect the agent to a messaging channel so partners can reach it, and route unresolved conversations to a fallback queue.

1. From Setup, in the Quick Find box, search and select Messaging Settings and [turn on Messaging](https://help.salesforce.com/s/articleView?id=service.livemessage_enable.htm&type=5&language=en_US).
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
5. Add Embedded Messaging to your site.
    1. Under All Sites, click **Builder** next to the site you created.
    2. Click **Components** and drag the Embedded Messaging component into the site footer.
    3. Click the messaging channel you configured and select **Add Credential-based User Verification**.
    4. Under Chat Button Visibility, select **Always Visible**.

### Set Up Partner Users

1. [Create a Partner User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_partner_user_374355.htm&language=en_US) that will interact with the agent.
2. Ensure that the partner user has access to Create Orders from Quote for Partner Community License, Price and Tax Calculations on Quotes for Partner Community License, and Product Catalog Manager Viewer permission sets.
3. From Object Manager, grant read-only access to the Asset, Asset Action Source, and Asset Action objects.
4. Assign the role to your user.
5. From Setup, in the Quick Find box, find and select **Digital**, enable the setting, and then refresh your browser.
6. Create a new contact.
7. Click **Enable Partner User**.
8. Assign the Custom Partner Community profile that you created to the contact.
9. Update the username to the user's email address.
10. Click **Save**.

Partners can now log in to the site and ask the Partner Success Agent to find an opportunity or build a quote, and the agent automatically routes the quoting work to the Partner Quoting Agent.