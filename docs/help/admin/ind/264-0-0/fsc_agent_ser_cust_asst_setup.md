---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 859c71224fcded320e0bac889dc590f2af6a227004ca9185d96b87605efe6604
title: Setup and Configuration of Banking Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f69f8c7ec125a8e1981d1c7527c93ec54bd0dcf5b65306b2b66b92b3823a7c6b
description: Get your Banking Service Customer Assistance agent up and running. Prepare your Salesforce org, configure necessary user permissions, and deploy your agent by using the prebuilt template to automate the routine customer request intake process across multiple channels.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of Banking Service Customer Assistance

Get your Banking Service Customer Assistance agent up and running. Prepare your Salesforce org, configure necessary user permissions, and deploy your agent by using the prebuilt template to automate the routine customer request intake process across multiple channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Prepare Your Org for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_prepare.htm&release=264.0.0&type=5)**  
    Before you get started with Agentforce Banking Service Customer Assistance, configure field-level security for the Case object and prepare your data records to support banking inquiries. If you use FSC Standard objects, add picklist values to the Issued Card object and enable the required financial account settings.
- **[Configure Agent User Permissions for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_permissions.htm&release=264.0.0&type=5)**  
    Give your agent the access it needs to handle banking service requests by assigning the required permission sets, object permissions, and field-level security.
- **[Create Agent from an Agentforce Banking Service Customer Assistance Template](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_create_agent.htm&release=264.0.0&type=5)**  
    Use the Banking Service Customer Assistance agent template to quickly build an agent that autonomously handles common banking service requests for customers. This agent works only on authenticated channels.
- **[Connect Banking Service Customer Assistance to WhatsApp](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_whatsapp.htm&release=264.0.0&type=5)**  
    Expand your service capabilities by connecting your Banking Service Assistance agent to WhatsApp. Configure an Enhanced WhatsApp channel and routing logic to let customers interact with your agent directly from their preferred messaging app.
- **[Integrate Banking Service Customer Assistance with Third-Party Websites](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_thirdparty.htm&release=264.0.0&type=5)**  
    Extend the reach of your banking services by deploying your agent to external, third-party websites. Configure Enhanced Chat, routing logic, and trusted URLs to embed the agent securely.
- **[Deploy Banking Service Customer Assistance to Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_experience_site.htm&release=264.0.0&type=5)**  
    Make your Banking Service Customer Assistance agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.
- **[Turn on Voice Conversations for Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_voice.htm&release=264.0.0&type=5)**  
    Set up Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), and then deploy a voice-enabled Banking Service Customer Assistance agent. Your agent can then answer inbound calls from banking customers and verify each caller's identity before it helps.
- **[Customize the Case Origin for Banking Service Customer Assistance in WhatsApp](https://help.salesforce.com/s/articleView?id=ind.fsc_service_cust_asst_case_origin.htm&release=264.0.0&type=5)**  
    The Create Case action in the Banking Service Customer Assistance in WhatsApp subagents sets the Case Origin to Phone. To show WhatsApp as the origin on these cases, add WhatsApp to the Case Origin picklist, and then update the Data Mappers and Integration Procedures to pass WhatsApp in the case origin payload.
- **[Banking Service Customer Assistance in WhatsApp Subagents, Data Mappers, and Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.fsc_service_cust_asst_subagents_datamap_ip.htm&release=264.0.0&type=5)**  
    Use the table in this topic to find the Data Mapper, Integration Procedure, or flow for each subagent when you change the Case Origin value for Banking Service Customer Assistance in WhatsApp.