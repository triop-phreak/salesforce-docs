---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7334d74b2a0fe1b6b94a971e88bb3f3f7b7f5c519b54cd15cafe382d162cd443
title: Create Agent from an Agentforce Banking Service Customer Assistance Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23e551f073feaeb649fcc4b1bda77321da58a3e4c5fdb1dbb20f3020e7891e70
description: Use the Banking Service Customer Assistance agent template to quickly build an agent that autonomously handles common banking service requests for customers. This agent works only on authenticated channels.
products:
  - Financial Services
release: "264"
---
# Create Agent from an Agentforce Banking Service Customer Assistance Template

Use the Banking Service Customer Assistance agent template to quickly build an agent that autonomously handles common banking service requests for customers. This agent works only on authenticated channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d363023e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363023e74 ">To access Banking Service Customer Assistance subagents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363023e74 ">Financial Services Cloud Extension OR FSC Service</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363023e74 ">To create an agent by using the Agentforce Service Agent template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363023e74 ">Manage AI Agents and Manage Agentforce Service Agents OR Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you verified the Omnistudio settings.

- [Enable the Omnistudio Metadata setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US).
- [Disable the Omnistudio Managed Package Runtime setting](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_the_managed_package_designer.htm&language=en_US)​.

1. [Set up Einstein generative AI to get access to powerful generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
3. Turn on Banking Service Customer Assistance to access the agent template with prebuilt subagents and actions.
    1. From Setup, in the Quick Find box, enter Banking Service Assistance, and then under Agentforce for Financial Services, select **Banking Service Assistance Settings**.
    2. Turn on Banking Service Customer Assistance.
4. [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US) by using the Banking Service Customer Assistance template and configure the settings according to your needs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Banking Service Customer Assistance agent template and subagents are now available in the New Agentforce Builder.
    
    If you’re creating an agent using the **Create with Gen AI** option, make sure to include Banking Service Customer Assistance subagents.
5. Create and activate service processes for these subagents: [Subagent: Fee Reversal (beta)](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_fee_rvrsl.htm&language=en_US), [Subagent: Address Update Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_addr_updt.htm&release=264.0.0&type=5 "Interacts with the customer to update addresses for their accounts and financial accounts. The subagent identifies the customer, displays available addresses for selection, gathers new address details, and creates a case for the update."), and [Subagent: Report and Replace a Card Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_report_card.htm&release=264.0.0&type=5 "Enable the Agentforce service agent to process a customer’s request to report a lost, stolen, destroyed, or captured credit or debit card to prevent unauthorized use and manage replacement requests. This subagent retrieves customer card details, creates a case to permanently block the card, and orders a replacement. This subagent handles permanent closures rather than temporary locks.").
6. If you want to add the agent to your Experience Cloud site, see [Deploy Banking Service Customer Assistance to Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_experience_site.htm&release=264.0.0&type=5 "Make your Banking Service Customer Assistance agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.").
7. If you want to connect the agent to WhatsApp, see [Connect Banking Service Customer Assistance to WhatsApp](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_whatsapp.htm&release=264.0.0&type=5 "Expand your service capabilities by connecting your Banking Service Assistance agent to WhatsApp. Configure an Enhanced WhatsApp channel and routing logic to let customers interact with your agent directly from their preferred messaging app.").
8. If you want to extend the agent support to third-party websites, see [Integrate Banking Service Customer Assistance with Third-Party Websites](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_thirdparty.htm&release=264.0.0&type=5 "Extend the reach of your banking services by deploying your agent to external, third-party websites. Configure Enhanced Chat, routing logic, and trusted URLs to embed the agent securely.").