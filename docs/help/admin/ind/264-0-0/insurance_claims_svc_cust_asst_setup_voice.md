---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 966acac026729831aa4bafeb83b07eb4bdc6bf9c93322e2ddcca3cbedf36606c
title: Set Up Voice for Claims Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_setup_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b78e27ddf44bc112da22b40c2210a039c0d2a5bf288a7bdb172b592584817946
description: Route a policyholder's claim call to the Claims Service Customer Assistance agent. Set up Omni-Channel, a Service Cloud Voice queue, an Omni-Channel flow, and an Agentforce Voice channel.
products:
  - Financial Services
release: "264"
---
# Set Up Voice for Claims Service Customer Assistance

Route a policyholder's claim call to the Claims Service Customer Assistance agent. Set up Omni-Channel, a Service Cloud Voice queue, an Omni-Channel flow, and an Agentforce Voice channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d351613e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351613e75 ">To create an agent from an Agentforce Service Agent template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351613e75 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Service Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351613e75 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351613e75 ">Agentforce Service Agent User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter **Omni-Channel Settings**, and then select **Omni-Channel Settings**. Turn on **Enable Omni-Channel**, and then select **Automatically log agents in to Omni-Channel in the new window or tab**.
    
    For more information, see [Enable and Configure Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&type=5&language=en_US).
2. Create a routing configuration for your queue.
    
    For more information, see [Create Routing Configurations for Your Queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&type=5&language=en_US).
3. Create a queue, and relate the queue to the routing configuration.
    
    For more information, see [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US).
4. Create an Omni-Channel flow named `Route To Voice Agent`, or use another name. Create a variable, add a Route Work element, and then save and activate the flow.
    
    For more information, see [Create an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&type=5&language=en_US).
5. Procure a phone number for the channel.
    
    For more information, see [Procure a Phone Number for the Channel](https://help.salesforce.com/s/articleView?id=ai.telephony_procure_phone_number.htm&type=5&language=en_US).
6. After the phone number is live, create the channel for Agentforce Voice. Link the phone number and the Route To Voice Agent flow, save, and then activate the channel.
    
    For more information, see [Create the Channel for Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agent_voice_channel.htm&type=5&language=en_US).
7. On the channel, turn on **Voice Call Recording**.
8. Add the Enhanced Conversation component to the Voice Call record page.
    1. From the App Launcher, find and select **Voice Call**.
    2. Open a Voice Call record, and then edit the page.
    3. Add a custom tab named **Conversation**.
    4. Add the Enhanced Conversation component to the tab.