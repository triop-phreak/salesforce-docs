---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c869e390f7a6726aa51969a53926c25b54deb8c394b88f4fceaca26ff7c6db6
title: Configure Referral Management Through Conversation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_referral_management_setup_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_referral_management_setup_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35842ac0442b59203ba98cbc1c6a4ddbb29279c7201a450e1c2c989ffc1bcf63
description: Configure Health Referral Management without clicking through dozens of setup pages by using a conversational setup assistant in your AI coding assistant. The setup flow walks you through Clinical Service Request page layouts, referral creation flows, provider search integration, case automation, and orchestration. Optional acts cover eligibility and benefits verification, prior authorization, predictive scoring, patient and provider outreach, and the Experience Cloud guest portal.
products:
  - Cross Cloud
release: "264"
---
# Configure Referral Management Through Conversation

Configure Health Referral Management without clicking through dozens of setup pages by using a conversational setup assistant in your AI coding assistant. The setup flow walks you through Clinical Service Request page layouts, referral creation flows, provider search integration, case automation, and orchestration. Optional acts cover eligibility and benefits verification, prior authorization, predictive scoring, patient and provider outreach, and the Experience Cloud guest portal.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Health Cloud, Health Cloud Referral Management, and Agentforce for Health Cloud add-on licenses. You can run the setup skills using an AI coding assistant, such as Agentforce Vibes or Claude Code, that's connected to the Headless 360 MCP Server (Beta).

_Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at_ [_Agreements - Salesforce.com_](https://www.salesforce.com/company/legal/agreements/) _or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the_ [_Product Terms Directory_](https://ptd.salesforce.com/)_. Use of this beta service is at the Customer's sole discretion._

**How:** Connect your AI coding assistant to your org through the Headless 360 MCP Server (Beta) and Salesforce CLI. Type a plain-language request to set up Health Cloud, followed by Referral Management. For example, “Set up Health Cloud in this org” and "Set up Referral Management in this org". Your assistant selects the necessary skills and guides you through the rest of the setup. Some steps still require manual actions. The assistant flags those steps when they come up.

#### See Also

- [_Salesforce Help:_ Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Help:_ Headless 360 MCP Servers (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [_Salesforce Help:_ Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_clinical_data_model.htm&language=en_US)