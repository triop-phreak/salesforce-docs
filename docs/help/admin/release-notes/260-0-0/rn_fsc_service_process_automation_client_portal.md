---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a613b5fa55eb2b03eb2ea5e0b3e837777cd1bee10614e343e0949590ac4dc51a
title: Speed Up Resolutions for Service Processes with Agentic Self-Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_fsc_service_process_automation_client_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_service_process_automation_client_portal.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b64b4eb9c79db6d4d6ac578ad1e6e19c438f68420d8d14226ced5ab09d8de70b
description: Unify the customer self-service experience in the Financial Services Client portal template with new AI-powered components. Your users can view AI-generated summaries and the most common related questions, ranked by popularity, directly on a service process knowledge article page. Select a word or phrase in a service process knowledge article to trigger a quick chat that uses this context to provide context-aware answers. View service processes that are deployed using Unified Catalog on the service catalog page. In addition, with the Associated Service Processes component, users can launch actions, such as order a checkbook, from relevant articles.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Speed Up Resolutions for Service Processes with Agentic Self-Service

Unify the customer self-service experience in the Financial Services Client portal template with new AI-powered components. Your users can view AI-generated summaries and the most common related questions, ranked by popularity, directly on a service process knowledge article page. Select a word or phrase in a service process knowledge article to trigger a quick chat that uses this context to provide context-aware answers. View service processes that are deployed using Unified Catalog on the service catalog page. In addition, with the Associated Service Processes component, users can launch actions, such as order a checkbook, from relevant articles.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with Agentforce Financial Services, formerly Financial Services Cloud, and the Agentforce Service Agent add-on.

**Who:** This feature is available to users with a Customer Community or Customer Community Plus license, and with a Knowledge license when accessing knowledge-related features. Site builders need the appropriate permissions to configure the Dynamic Q&A component in Experience Builder.

**How:** To generate article summaries and dynamic Q&A, turn on Service AI Grounding in Setup and configure the required prompt templates. For the Quick chat component to use your knowledge base, create a data library and assign it to the agent created by using Agentforce Service Agent template available in the Agent Builder. To display associated service processes, configure Unified Catalog Management (UCM) and associate knowledge articles with specific services.