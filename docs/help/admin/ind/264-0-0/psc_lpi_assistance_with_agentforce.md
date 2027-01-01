---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7014062a26583e32e9ffa92e99eab779afbb3251938c187b4565ecf0bdd0a2b3
title: Constituent Agent for LPI Assistance with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_lpi_assistance_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_lpi_assistance_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e45dd940a1f2a6b538d8f7701a644200817e594ec850e657bb4f1054068febb0
description: Use an AI-powered agent on your Public Sector Experience Cloud site to help constituents identify the licenses, permits, and inspections they need for their business or personal goals.
products:
  - Public Sector
release: "264"
---
# Constituent Agent for LPI Assistance with Agentforce

Use an AI-powered agent on your Public Sector Experience Cloud site to help constituents identify the licenses, permits, and inspections they need for their business or personal goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Constituent Agent for LPI Assistance is an AI-powered bot designed for your License and Permit portal. It assists constituents by answering questions about regulations and guiding them through the preapplication processes to identify the correct authorizations needed.

The agent uses these technologies to assist users:

- Retrieval Augmented Generation (RAG): The agent answers constituent FAQs by retrieving information directly from your agency’s unstructured policy manuals. You provide these documents to the agent through the Agentforce Data Library. This process makes sure that the agent's answers are grounded in your specific, approved policy content.
- Business Rules Engine (BRE): The agent assesses constituent needs to determine which licenses and permits apply to their situation. It uses logic that you configure to evaluate user responses against your regulatory criteria.

Public Sector provides a prebuilt Licensing, Permit, and Inspection (LPI) Subagent. This subagent includes the necessary actions and prompt templates to turn on the agent to answer questions about permit discovery and assess constituent needs.

- **[Constituent Agent for LPI Assistance Actions](https://help.salesforce.com/s/articleView?id=ind.psc_lpi_agent_topic_and_actions.htm&release=264.0.0&type=5)**  
    Review the actions, flows, and prompt templates included with the Licensing, Permit, and Inspection (LPI) Subagent.
- **[Considerations for Constituent Agent for LPI Assistance](https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_lpi_assistance.htm&release=264.0.0&type=5)**  
    Review these considerations before setting up the LPI Assistance Agent.
- **[Configure Prerequisites for Constituent Agent for LPI Assistance](https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_lpi_assistance.htm&release=264.0.0&type=5)**  
    Before you set up the agent to assist constituents, complete these prerequisites.
- **[Set Up the Constituent Agent for LPI Assistance](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_lpi_agent.htm&release=264.0.0&type=5)**  
    Set up and deploy the Constituent Agent for LPI Assistance on your Experience Cloud site. Configure the required licenses, prepare your policy manuals, and deploy the agent to your License and Permit portal.