---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe99162b555654fe767dd6220b599434fd0bbe8db0ef41e2b24adc152eded4fb
title: Agentforce for Billing Service Assistance Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_agentforce_for_billing_service_assistance_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_agentforce_for_billing_service_assistance_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcdc4580ab407409a8d93ed76752a4eee4d1dc958ca7cce88622e8d90000c073
description: Use Billing Service Assistance Agent to give customers fast, conversational explanations for invoice charges directly in your Experience Cloud billing portal.
products:
  - Revenue Cloud
release: "264"
---
# Agentforce for Billing Service Assistance Agent

Use Billing Service Assistance Agent to give customers fast, conversational explanations for invoice charges directly in your Experience Cloud billing portal.

If customers are confused by charges on their invoices, Billing Service Assistance Agent helps them get clear explanations without opening a support case. Customers stay on the invoice page, ask questions about specific invoice lines, and receive generative AI–powered explanations in real time.

Billing Service Assistance Agent is for external community users who use your billing portal to review and manage their own invoices. These users include:

- Individual customers who sign in to view, download, or pay invoices.
- Business or partner contacts who access billing information for their account through the portal.

Use Billing Service Assistance Agent to:

- Deflect billing-related support cases by resolving common charge explanation questions directly from the self-service portal.
- Improve customer clarity by providing plain-language explanations for technical or confusing invoice charges.
- Offer a consistent self-service experience where customers get help without leaving the invoice page.

Billing Service Assistance Agent runs in your Experience Cloud billing portal and uses existing billing data to explain invoice charges. When a signed-in customer views an invoice, they open Embedded Messaging and ask a question such as “Explain this Slack subscription fee.” The agent uses generative AI with Revenue Cloud Billing data to return a short, plain-language explanation in the chat window.

- **[Set Up Billing Service Assistance Agent for Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_set_up_billing_service_assistance_agent_for_experience_cloud.htm&release=264.0.0&type=5)**  
    Configure service access, security, and data sharing so that external users can securely interact with Billing Service Assistance Agent through Embedded Messaging in an Experience Cloud site.
- **[Subagent: Billing Inquiries](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_billing_inquiries.htm&release=264.0.0&type=5)**  
    Use Agentforce to help internal teams quickly access and understand key billing information. The Billing Inquiries subagent answers questions about account balances, payment plans, upcoming payment dates, invoice details, and downloadable invoice documents. Users can ask about an account or a specific invoice, and the agent automatically identifies the right billing flow to run. The subagent consolidates information from Revenue Cloud Billing so teams can resolve billing questions efficiently and confidently.