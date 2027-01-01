---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2452734a0a2aa42f58746a1a3c1f8bf05075afa26ac4980adf2d435eb1b74f5c
title: Connect Asset Finance Management for Customers to WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_asset_fin_mgmt_for_cust_deploy_to_whatsapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_deploy_to_whatsapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d790cdf643bea0c1650c755eb83889cb168cfd6e8cc19f94d28e0ce93b43a71a
description: Expand your service capabilities by connecting your Asset Finance Management for Customers agent to WhatsApp. Configure an Enhanced WhatsApp channel and routing logic to let customers interact with your agent directly from their preferred messaging app.
products:
  - Automotive
release: "264"
---
# Connect Asset Finance Management for Customers to WhatsApp

Expand your service capabilities by connecting your Asset Finance Management for Customers agent to WhatsApp. Configure an Enhanced WhatsApp channel and routing logic to let customers interact with your agent directly from their preferred messaging app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41342e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e76 ">
              <p style="margin-bottom:0;">To create and edit a flow:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e76 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e76 ">
              <p style="margin-bottom:0;">To customize an Experience Cloud site:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e76 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience
                admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US&type=5).
- [Prepare Your Org for Asset Finance Management for Customers](https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_setup_prep_org.htm&release=264.0.0&type=5 "Before you get started with Asset Finance Management for Customers, configure your org with the required licenses, prepare your data records and set up required features to use this agent.").
- [Configure User Permissions for Asset Finance Management for Customers](https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_perms.htm&release=264.0.0&type=5 "Assign the required permissions to users for enabling the Asset Finance Management for Customers agent.").
- [Create an Agent from an Agentforce Asset Finance Management for Customers Template](https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_create_agent.htm&release=264.0.0&type=5 "Use the Asset Finance Management for Customers agent template to quickly build an agent that autonomously handles financial service processes for Automotive loans, leases, and financial accounts that customers can access from an Experience Cloud site.").
- [Give Users Access to Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_permissions_parent.htm&language=en_US&type=5)

## Set Up Routing and Queues for WhatsApp Messaging Sessions

### Required Editions

Define how incoming WhatsApp messages are prioritized and distributed. Configure routing settings and fallback queues to ensure messages always find a destination, even if the primary agent is unavailable.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41342e199">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e199 ">To set up Omni-Channel:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e199 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. To route messaging sessions from WhatsApp channel to the agent, turn on [Enhanced Omni-Channel Routing](https://help.salesforce.com/s/articleView?id=service.omnichannel_upgrade_standard_to_enhanced.htm&language=en_US&type=5).
2. [Create Routing Configurations for the queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US&type=5).
    1. In the Routing Settings section, enter a value for the routing priority, such as 1, and select **Most Available** for the routing model.
    2. In the Work Item Size section, enter a value for the unit capacity, such as 2.
    3. Save your changes.
3. [Create a fallback queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US&type=5) to receive any messaging sessions that the associated flow can’t route. Add Messaging Session as the supported object and the Routing Configuration created in step 2.

## Configure an Enhanced WhatsApp Messaging Channel

### Required Editions

Establish the connection between your WhatsApp business phone number and Salesforce. Create and activate an Enhanced WhatsApp channel to enable message flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41342e300">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e300 ">
                <p style="margin-bottom:0;">To set up WhatsApp channels:</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e300 ">Configure Messaging AND View Setup and Configuration</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e300 ">
                <p style="margin-bottom:0;">To create WhatsApp channels:</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41342e300 ">
                <p>System Administrator AND Configure Messaging</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Configure Messaging AND Customize Application AND Manage Auth. Providers AND
                  View Setup and Configuration AND Modify All Data</p>
              </td>

            </tr>
          </tbody>
        </table>

1. [Prepare to Create Your Channel](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&language=en_US&type=5).
2. [Create Your Channel in Setup](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&language=en_US&type=5).
    
    In the Routing section, select the **Omni-Flow** routing type. Add the Omni-Channel flow and a fallback queue that you created previously.
3. [Configure Consent Settings for an Enhanced Channel](https://help.salesforce.com/s/articleView?id=service.messaging_consent_status.htm&language=en_US&type=5).
4. [Activate the Channel](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&language=en_US&type=5).
    
    To test the connection, send a message to your configured WhatsApp number. Verify that the message is routed to the agent through Omni-Channel and the customer receives the agent's reply on WhatsApp.

WhatsApp messages are now routed to Salesforce. Depending on whether the customer is a known contact, the session is handled by the Asset Finance Management for Customers Agent or the Agentforce Service Agent (or General FAQ agent).