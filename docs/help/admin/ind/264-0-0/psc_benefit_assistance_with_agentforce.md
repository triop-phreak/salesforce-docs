---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 957947d1452d62808a328933b4594cb2c11e3cdee56fa0bcb85ad34ce72b2d9b
title: Benefit Assistance with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_benefit_assistance_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29d7d26b7177094198903715b1ac01fde54d8b3b81e6bc298856291c9df7ff84
description: Use an AI-powered chatbot on your Experience Cloud site to provide constituents with information about benefit programs, qualification criteria, and application processes.
products:
  - Public Sector
release: "264"
---
# Benefit Assistance with Agentforce

Use an AI-powered chatbot on your Experience Cloud site to provide constituents with information about benefit programs, qualification criteria, and application processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Benefit Assistance Agent is an AI-powered chatbot for your Experience Cloud site. It provides constituents with information about your benefit programs, qualification criteria, and application processes by answering questions and guiding them through pre-screening questionnaires. The agent can be deployed to assist both guest users and authenticated (logged-in) users on your portal.

The Benefit Assistance Agent uses two core technologies to assist users:

Retrieval Augmented Generation (RAG)

The agent answers constituent questions by retrieving information directly from your agency’s official policy documents. You provide these documents to the agent through the Agentforce Data Library. This process ensures that the agent's answers are grounded in your specific, approved content.

Discovery Framework

The agent runs pre-screening questionnaires to help determine a constituent's potential qualification for benefits. It uses flows and decision tables that you configure to evaluate user responses against your program's qualifying criteria.

Public Sector provides a pre-built Benefit Assistance Subagent that includes the necessary flows and prompt templates for the agent to function. These components are designed to answer questions based on your policy documents, ask constituents a series of pre-screening questions, and check which benefits they may qualify for.

- **[Configure the Benefit Assistance Agent](https://help.salesforce.com/s/articleView?id=ind.psc_configure_benefit_assistance_agent.htm&release=264.0.0&type=5)**  
    Set up and deploy the Benefit Assistance Agent on your Experience Cloud site. This task guides you through configuring the required licenses, setting up qualification checks, preparing your policy documents, and deploying the agent to your constituent portal.
- **[Benefit Assistance Agent Actions](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_agent_actions.htm&release=264.0.0&type=5)**  
    Review the actions, flows, and prompt templates that are included with the Benefit Assistance Subagent in Public Sector. These components enable the agent to answer questions and determine benefit eligibility.