---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10a665ca2917333bbae8b314883547c7f9dcdf6d3819289ca0a3095795fba408
title: Work with Lightning Knowledge for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_work_with_knowledge.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_work_with_knowledge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87d7c42fd3c8b43b6fe52b695741772ba298198e1885d188509e822efeb70ece
description: Knowledge Management is a fundamental component of the IT Service ecosystem, acting as a central hub for critical information that drives efficiency, fosters self-service, and ultimately enhances overall IT service delivery.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Work with Lightning Knowledge for IT Services

Knowledge Management is a fundamental component of the IT Service ecosystem, acting as a central hub for critical information that drives efficiency, fosters self-service, and ultimately enhances overall IT service delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

A comprehensive knowledge base provides significant value across the entire IT Service landscape. A robust knowledge base:

- Accelerates Resolution and Support: Enables employees to resolve their issues independently, which reduces support requests and boosts IT efficiency by making past solutions instantly accessible.
- Enhances Service Consistency: Systematizes the capture and sharing of reliable information, ensuring all service delivery is consistent and improves end-user satisfaction.
- Provides AI-powered Automation: A dynamic, high-quality knowledge repository serves as foundational data that directly fuels AI features like Agentforce, allowing the system to provide intelligent responses and enhance service delivery.

## Before You Begin

Before you begin working with Knowledge in IT Service, review these foundational resources.

- [Create and Edit Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_article_create.htm&type=5&language=en_US)
- [Publish Articles and Translations](https://help.salesforce.com/s/articleView?id=service.knowledge_article_publish.htm&type=5&language=en_US)
- [Translate Articles in Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_article_translation_lex.htm&type=5&language=en_US)
- [Search for Knowledge Articles in Lightning Experience](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_search.htm&type=5&language=en_US)
- [Archive Articles and Translations](https://help.salesforce.com/s/articleView?id=service.knowledge_article_archive.htm&type=5&language=en_US)
- [Delete Articles and Translations](https://help.salesforce.com/s/articleView?id=service.knowledge_article_delete.htm&type=5&language=en_US)
- [Create Data Categories for Articles](https://help.salesforce.com/s/articleView?id=service.category_parent_admin.htm&type=5&language=en_US). Data categories help you classify and organize your knowledge base.
- [Flow Approvals for Lightning Knowledge.](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_flow_approvals.htm&type=5&language=en_US) With Flow Orchestrator, you can easily manage multi-stage article approvals.

## Knowledge for Different IT Service Users and Processes

Knowledge articles are used by a diverse range of users and integrated into various IT service processes. Here’s how knowledge transforms how organizations manage and resolve IT-related issues across different stages of IT service management.

 
| Who Uses Knowledge? | How Is Knowledge Used? |
| --- | --- |
| Employees | Employees utilize the Agentforce Employee portal to search for and view knowledge articles for common requests and issues. They also receive summarized answers and troubleshooting steps from Agentforce via channels such as the portal. Teams, or Slack. |
| Incident fulfillers and managers | IT support reps can search for and relate knowledge articles to active incidents. A knowledge article can provide a solution or a quick workaround for an easy resolution. They also receive proactive recommendations for relevant articles in the IT Service Desk app while working on issues. |
| Problem fulfillers and managers | When diagnosing the root cause of an incident, IT support reps can reference existing knowledge articles. After identifying a root cause, they can create a new Known Error article or a Troubleshooting article to document the issue and any workarounds. |
| Change fulfillers and managers | IT support reps can refer to knowledge articles, for processes related to risk mitigation or deployments in production orgs when planning changes and preparing for approvals. They can also create knowledge articles to capture feedback or document new processes after a change is deployed. |
| Agentforce Agents | Knowledge articles serve as foundational grounding data for Agentforce's AI models, helping the AI contextualize responses and generate accurate outputs for both employees and IT teams. Agentforce also leverages knowledge articles, along with past problems and resolution notes to assist with Root Cause Analysis (RCA). |