---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74dff7935c04ac455ed1b0853105c8162d28d1d96a07148be2c5d003366eb3a4
title: Integrate Banking Service Customer Assistance with Third-Party Websites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_thirdparty.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_thirdparty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 551842ede120abc4195db536abbde4de886d15dbb1f2e4a87c0226291eca2c7f
description: Extend the reach of your banking services by deploying your agent to external, third-party websites. Configure Enhanced Chat, routing logic, and trusted URLs to embed the agent securely.
products:
  - Financial Services
release: "264"
---
# Integrate Banking Service Customer Assistance with Third-Party Websites

Extend the reach of your banking services by deploying your agent to external, third-party websites. Configure Enhanced Chat, routing logic, and trusted URLs to embed the agent securely.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d278703e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d278703e74 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d278703e74 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d278703e74 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d278703e74 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Secure your messaging sessions on external websites by adding token-based user verification to meet your business’s security requirements. See [Token-Based User Verification Setup for Enhanced Web Chat Channels](https://help.salesforce.com/s/articleView?id=service.user_verification_overview.htm&language=en_US).

1. [Create Routing Configurations for the queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US).
    1. In the Routing Settings section, enter a value for the routing priority, such as 1, and select **Most Available** for the routing model.
    2. In the Work Item Size section, enter a value for the unit capacity, such as 2.
    3. Save your changes.
2. [Create a fallback queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US) to receive any messaging sessions that the associated flow can’t route. Add Messaging Session as the supported object and the Routing Configuration created in step 2.
3. To add an inbound Omni-Channel flow that routes messages to the agent, clone and activate the prebuilt ‘Route Third-Party Website Messaging Session to Banking Service Customer Assistance’ flow template.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Open the Route Third-Party Website Messaging Session to Banking Service Customer Assistance flow.
    3. In the Route Work element named Route Messaging Session to Banking Service Agent, select the Banking Service Agent and a fallback queue. This routes the authenticated session to the Banking Service Customer Assistance when the customer's contact record exists in Salesforce.
    4. In the Route Work element named Route Messaging Session to Agentforce Service Agent, select the Agentforce Service Agent (or any General FAQ agent) and a fallback queue. This routes the authenticated session to the selected agent when the customer's contact record doesn’t exist in Salesforce.
    5. In the Route Work element named Route Messaging Session To Agentforce Service Agent for Customer Verification, select an agent configured with the Customer Verification subagent and a fallback queue. This routes the messaging sessions for unauthenticated users to the selected agent for user verification.
    6. Click **Done**.
    7. Click **Save As**.
    8. Activate the flow.
4. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can’t use a single messaging channel for both authenticated and unauthenticated scenarios on third-party websites. If you require both, create a dedicated messaging channel for each scenario.
    
    [Create an Enhanced Chat channel and deployment](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US).
    
    When you create an Enhanced Chat messaging channel, a new embedded service deployment gets created automatically.
5. [Configure an Enhanced Web Chat Deployment for an external website](https://help.salesforce.com/s/articleView?id=service.miaw_configure_web_deployment_1.htm&language=en_US).
6. Test your messaging deployment.
    1. From Setup, in the Quick Find box, enter Embedded Service Deployments, and then select **Embedded Service Deployments**.
    2. Click the downward arrow to the right of your deployment, and then select **View**.
    3. On the Test Messaging card, click **Test Messaging**.
    4. Open the chat window and verify that you can see the Agentforce Banking Service Customer Assistance and its welcome message.
    5. Close the browser tab.
7. Specify the URLs that you trust to interact with your users and network. See [Add a Trusted URL](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US).