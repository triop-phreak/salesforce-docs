---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44c36c30b0bfda93f515ca6817705cb52bc3ed8f914627d230b82c006bd03dfa
title: Deploy Banking Service Customer Assistance to Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb86f8d4ec951600afe3ab570751989c2d43e944724354406b5ec66f08efd6b3
description: Make your Banking Service Customer Assistance agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.
products:
  - Financial Services
release: "264"
---
# Deploy Banking Service Customer Assistance to Experience Cloud Site

Make your Banking Service Customer Assistance agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44215e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44215e74 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44215e74 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44215e74 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44215e74 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience
                admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US).
- [Prepare Your Org for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_prepare.htm&release=264.0.0&type=5 "Before you get started with Agentforce Banking Service Customer Assistance, configure field-level security for the Case object and prepare your data records to support banking inquiries. If you use FSC Standard objects, add picklist values to the Issued Card object and enable the required financial account settings.")​.
- [Configure Agent User Permissions for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_permissions.htm&release=264.0.0&type=5 "Give your agent the access it needs to handle banking service requests by assigning the required permission sets, object permissions, and field-level security.")​.
- [Create Agent from an Agentforce Banking Service Customer Assistance Template](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_create_agent.htm&release=264.0.0&type=5 "Use the Banking Service Customer Assistance agent template to quickly build an agent that autonomously handles common banking service requests for customers. This agent works only on authenticated channels.")​.
- [Give Users Access to Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_prepare_users.htm&language=en_US).

1. [Create Routing Configurations for the queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US).
2. [Create a Service Channel for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.service_presence_create_service_channel.htm&language=en_US).
3. [Create a fallback queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US) to receive any messaging sessions that the associated flow can’t route. Add Messaging Session as the supported object and the Routing Configuration that you created previously.
4. [Create an Omni-Channel flow](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_to.htm&language=en_US) that routes conversations to your agent. To route conversations for authenticated users, select the agent created by using the Banking Service Customer Assistance agent template.
5. [Create an Enhanced Chat channel and deployment](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US).
    
    When you create an Enhanced Chat messaging channel, a new embedded service deployment gets created automatically.
6. [Configure an Enhanced Web Chat Deployment in an Experience Builder site](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_experience_builder.htm&language=en_US).