---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef09a24ab34fd06fd19e0d43326ea86d60870cb8c707250c04e2d108094e6e0e
title: Connect Banking Service Customer Assistance to WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_whatsapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_whatsapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cf0666c6de3ee88e8c8580eae810a6b075aee29d49cf59a9c4f2c656c7619f0
description: Expand your service capabilities by connecting your Banking Service Assistance agent to WhatsApp. Configure an Enhanced WhatsApp channel and routing logic to let customers interact with your agent directly from their preferred messaging app.
products:
  - Financial Services
release: "264"
---
# Connect Banking Service Customer Assistance to WhatsApp

Expand your service capabilities by connecting your Banking Service Assistance agent to WhatsApp. Configure an Enhanced WhatsApp channel and routing logic to let customers interact with your agent directly from their preferred messaging app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Prerequisites:

- [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US).
- [Prepare Your Org for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_prepare.htm&release=264.0.0&type=5 "Before you get started with Agentforce Banking Service Customer Assistance, configure field-level security for the Case object and prepare your data records to support banking inquiries. If you use FSC Standard objects, add picklist values to the Issued Card object and enable the required financial account settings.")​.
- [Configure Agent User Permissions for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_permissions.htm&release=264.0.0&type=5 "Give your agent the access it needs to handle banking service requests by assigning the required permission sets, object permissions, and field-level security.")​.
- [Create Agent from an Agentforce Banking Service Customer Assistance Template](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_create_agent.htm&release=264.0.0&type=5 "Use the Banking Service Customer Assistance agent template to quickly build an agent that autonomously handles common banking service requests for customers. This agent works only on authenticated channels.")​.
- [Give Users Access to Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_permissions_parent.htm&language=en_US).

## Set Up Routing and Queues for WhatsApp Messaging Sessions

Define how incoming WhatsApp messages are prioritized and distributed. Configure routing settings and fallback queues to ensure messages always find a destination, even if the primary agent is unavailable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34170e142">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e142 ">To set up Omni-Channel:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e142 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. To route messaging sessions from WhatsApp channel to the agent, turn on [Enhanced Omni-Channel Routing](https://help.salesforce.com/s/articleView?id=service.omnichannel_upgrade_standard_to_enhanced.htm&language=en_US).
2. [Create Routing Configurations for the queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US).
    1. In the Routing Settings section, enter a value for the routing priority, such as 1, and select **Most Available** for the routing model.
    2. In the Work Item Size section, enter a value for the unit capacity, such as 2.
    3. Save your changes.
3. [Create a fallback queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US) to receive any messaging sessions that the associated flow can’t route. Add Messaging Session as the supported object and the Routing Configuration created in step 2.

## Create an Omni-Channel Flow for WhatsApp Messaging Channel

To add an inbound Omni-Channel flow that routes messages to the agent, clone and activate the prebuilt ‘Route Messaging Session to Banking Service Agent’ flow template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34170e242">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e242 ">To set up Omni-Channel Flow and Enhanced Chat:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e242 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e242 ">To modify permission sets and profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e242 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the Route Messaging Session to Banking Service Agent flow.
3. In the Route Work element named Route Messaging Session to Banking Service Agent, select the Banking Service Agent and a fallback queue. This routes the authenticated WhatsApp session to the Banking Service Customer Assistance when the customer's contact record exists in Salesforce.
4. In the Route Work element named Route Messaging Session To Agentforce Service Agent, select the Agentforce Service Agent (or any General FAQ agent) and a fallback queue. This routes the authenticated WhatsApp session to the selected agent when the customer's contact record doesn’t exist in Salesforce.
5. Click **Done**.
6. Click **Save As**.
7. Activate the flow.

## Configure an Enhanced WhatsApp Messaging Channel

Establish the connection between your WhatsApp business phone number and Salesforce. Create and activate an Enhanced WhatsApp channel to enable message flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34170e355">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e355 ">To set up WhatsApp channels:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e355 ">Configure Messaging AND View Setup and Configuration</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e355 ">To create WhatsApp channels:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34170e355 ">
                <p>System Administrator AND Configure Messaging</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Configure Messaging AND Customize Application AND Manage Auth. Providers AND View Setup
                  and Configuration AND Modify All Data</p>
              </td>

            </tr>
          </tbody>
        </table>

1. [Prepare to Create Your Channel](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&language=en_US).
2. [Create Your Channel in Setup](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&language=en_US).
    
    In the Routing section, select the **Omni-Flow** routing type. Add the Omni-Channel flow and a fallback queue that you created previously.
3. [Configure Consent Settings for an Enhanced Channel](https://help.salesforce.com/s/articleView?id=service.messaging_consent_status.htm&language=en_US).
4. [Activate the Channel](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&language=en_US).
    
    To test the connection, send a message to your configured WhatsApp number. Verify that the message is routed to the agent through Omni-Channel and the customer receives the agent's reply on WhatsApp.

WhatsApp messages are now routed to Salesforce. Depending on whether the customer is a known contact, the session is handled by the Banking Service Customer Assistance Agent or the Agentforce Service Agent (or General FAQ agent).

The Create Case action sets Case Origin to Phone. To show WhatsApp as the origin on these cases, see [Customize the Case Origin for Banking Service Customer Assistance in WhatsApp](https://help.salesforce.com/s/articleView?id=ind.fsc_service_cust_asst_subagents_datamap_ip.htm&language=en_US).